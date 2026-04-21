import { useState, useMemo, useCallback } from 'react';
import { PRODUCTS } from '../data/products';

const ITEMS_PER_PAGE = 8;

export const useProducts = (initialCategory = 'all') => {
  const [category,   setCategory]   = useState(initialCategory);
  const [search,     setSearch]     = useState('');
  const [sortBy,     setSortBy]     = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [minRating,  setMinRating]  = useState(0);
  const [page,       setPage]       = useState(1);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (category !== 'all') list = list.filter(p => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.seller.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (minRating > 0) list = list.filter(p => p.rating >= minRating);
    switch (sortBy) {
      case 'price-asc':  list.sort((a,b) => a.price-b.price); break;
      case 'price-desc': list.sort((a,b) => b.price-a.price); break;
      case 'rating':     list.sort((a,b) => b.rating-a.rating); break;
      case 'newest':     list.sort((a,b) => (b.isNew?1:0)-(a.isNew?1:0)); break;
      case 'popular':    list.sort((a,b) => b.reviewCount-a.reviewCount); break;
      default:           list.sort((a,b) => (b.isFeatured?1:0)-(a.isFeatured?1:0));
    }
    return list;
  }, [category, search, priceRange, minRating, sortBy]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated  = useMemo(() => filtered.slice((page-1)*ITEMS_PER_PAGE, page*ITEMS_PER_PAGE), [filtered,page]);
  const resetPage  = useCallback(() => setPage(1), []);

  const handleCategoryChange = useCallback((cat) => { setCategory(cat); resetPage(); }, [resetPage]);
  const handleSearch         = useCallback((q)   => { setSearch(q);    resetPage(); }, [resetPage]);
  const handleSort           = useCallback((s)   => { setSortBy(s);    resetPage(); }, [resetPage]);
  const handlePriceRange     = useCallback((r)   => { setPriceRange(r);resetPage(); }, [resetPage]);
  const handleRating         = useCallback((r)   => { setMinRating(r); resetPage(); }, [resetPage]);
  const resetFilters         = useCallback(() => {
    setCategory('all'); setSearch(''); setSortBy('featured');
    setPriceRange([0,10000]); setMinRating(0); resetPage();
  }, [resetPage]);

  return {
    products: paginated, allFiltered: filtered, totalCount: filtered.length,
    page, setPage, totalPages,
    category, search, sortBy, priceRange, minRating,
    handleCategoryChange, handleSearch, handleSort,
    handlePriceRange, handleRating, resetFilters,
  };
};
