import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown, LayoutGrid, List, ArrowUpDown } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { ProductCard, SkeletonCard, SectionHeading, Pagination, EmptyState, FadeUp } from '../components/ui';
import { useProducts } from '../hooks/useProducts';
import { useApp } from '../context/AppContext';

// ── Price range slider ─────────────────────────────────────────────────────────
const PriceSlider = ({ value, onChange }) => (
  <div>
    <div className="flex justify-between text-xs font-sans text-gray-500 mb-2">
      <span>₹{value[0].toLocaleString('en-IN')}</span>
      <span>₹{value[1].toLocaleString('en-IN')}</span>
    </div>
    <input
      type="range"
      min={0} max={10000} step={100}
      value={value[1]}
      onChange={e => onChange([value[0], Number(e.target.value)])}
      className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer
        [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
        [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-500
        [&::-webkit-slider-thumb]:shadow-brand [&::-webkit-slider-thumb]:cursor-pointer"
    />
    <div className="flex justify-between text-[10px] text-gray-400 font-sans mt-1">
      <span>₹0</span><span>₹10,000</span>
    </div>
  </div>
);

// ── Filter sidebar / panel ─────────────────────────────────────────────────────
const FilterPanel = ({ show, filters, handlers, onClose }) => {
  const { category, priceRange, minRating, handleCategoryChange, handlePriceRange, handleRating, resetFilters } = filters;

  const activeCount = [
    category !== 'all',
    priceRange[1] < 10000,
    minRating > 0,
  ].filter(Boolean).length;

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className="card p-5 mb-5">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold font-sans text-gray-900 dark:text-white text-sm">Filters</h3>
                {activeCount > 0 && (
                  <span className="badge bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                    {activeCount} active
                  </span>
                )}
              </div>
              {activeCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-brand-500 hover:text-brand-600 font-semibold font-sans transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Category */}
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider font-sans mb-3">Category</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium font-sans transition-all ${
                        category === cat.id
                          ? 'bg-brand-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {cat.emoji} {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider font-sans mb-3">Price Range</p>
                <PriceSlider value={priceRange} onChange={handlePriceRange} />
              </div>

              {/* Rating */}
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider font-sans mb-3">Min Rating</p>
                <div className="flex flex-wrap gap-2">
                  {[0, 3.5, 4, 4.5].map(r => (
                    <button
                      key={r}
                      onClick={() => handleRating(r)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium font-sans transition-all ${
                        minRating === r
                          ? 'bg-brand-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {r === 0 ? 'Any' : `${r}★+`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

// ── Main listing page ─────────────────────────────────────────────────────────
export default function ProductListingPage() {
  const [searchParams] = useSearchParams();
  const { searchQuery, setSearchQuery, wishlist } = useApp();
  const [showFilters, setShowFilters] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  const {
    products, allFiltered, totalCount,
    page, setPage, totalPages,
    category, search, sortBy, priceRange, minRating,
    handleCategoryChange, handleSearch, handleSort,
    handlePriceRange, handleRating, resetFilters,
  } = useProducts(searchParams.get('cat') || 'all');

  // Simulate loading on initial
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, [category, search, sortBy, priceRange, minRating]);

  // Sync search from URL param
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) handleSearch(q);
  }, []);

  const sortOptions = [
    { value: 'featured',   label: 'Featured' },
    { value: 'newest',     label: 'Newest First' },
    { value: 'price-asc',  label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'rating',     label: 'Highest Rated' },
    { value: 'popular',    label: 'Most Popular' },
  ];

  const activeFilterCount = [category !== 'all', priceRange[1] < 10000, minRating > 0].filter(Boolean).length;

  return (
    <div className="min-h-screen py-8 md:py-10">
      <div className="container-app">

        {/* ── Page header ── */}
        <FadeUp>
          <div className="mb-8">
            <p className="eyebrow mb-2">Our Marketplace</p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-gray-900 dark:text-white">
              All Products
            </h1>
            <p className="mt-2 text-gray-500 dark:text-gray-400 font-sans text-sm">
              {CATEGORIES.find(c => c.id === 'all')?.count || 12} handpicked products from independent creators
            </p>
          </div>
        </FadeUp>

        {/* ── Search bar ── */}
        <div className="relative max-w-2xl mb-6">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={e => handleSearch(e.target.value)}
            placeholder="Search by product name, seller, or tag…"
            className="input-base pl-11 pr-12 shadow-sm"
          />
          {search && (
            <button
              onClick={() => handleSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* ── Category chips ── */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`chip ${category === cat.id ? 'chip-active' : ''}`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── Toolbar ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 dark:text-gray-400 font-sans">
              {loading ? 'Searching…' : (
                <>
                  <span className="font-semibold text-gray-900 dark:text-white">{totalCount}</span>
                  {' '}product{totalCount !== 1 ? 's' : ''}
                </>
              )}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(v => !v)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium font-sans transition-all border ${
                showFilters || activeFilterCount > 0
                  ? 'bg-brand-500 text-white border-brand-500'
                  : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-brand-300'
              }`}
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-white/30 text-white rounded-full text-[10px] w-4 h-4 flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={e => handleSort(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 text-sm font-medium font-sans bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
              >
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* ── Filter panel ── */}
        <FilterPanel
          show={showFilters}
          filters={{ category, priceRange, minRating, handleCategoryChange, handlePriceRange, handleRating, resetFilters }}
          onClose={() => setShowFilters(false)}
        />

        {/* ── Product grid ── */}
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="grid grid-cols-1">
              <EmptyState
                icon="🔍"
                title="No products found"
                subtitle="Try adjusting your search or clearing your filters."
                action={resetFilters}
                actionLabel="Clear all filters"
              />
            </div>
          ) : (
            <motion.div
              key={`${category}-${search}-${sortBy}-${page}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
            >
              {products.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Pagination ── */}
        {!loading && <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />}
      </div>
    </div>
  );
}
