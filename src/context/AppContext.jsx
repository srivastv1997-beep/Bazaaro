import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  // ── Dark mode ───────────────────────────────────────────────────────────────
  const [darkMode, setDarkMode] = useState(() => {
    if (localStorage.getItem('darkMode') !== null)
      return localStorage.getItem('darkMode') === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  // ── Cart ────────────────────────────────────────────────────────────────────
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        toast.success(`${product.name.slice(0, 24)} — quantity updated`);
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + qty } : i);
      }
      toast.success(`Added to cart!`);
      return [...prev, { ...product, quantity: qty }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
    toast.success('Item removed');
  }, []);

  const updateQuantity = useCallback((id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
    toast.success('Cart cleared');
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const isInCart = useCallback((id) => cart.some(i => i.id === id), [cart]);

  // ── Wishlist ────────────────────────────────────────────────────────────────
  const [wishlist, setWishlist] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('wishlist')) || []); }
    catch { return new Set(); }
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify([...wishlist]));
  }, [wishlist]);

  const toggleWishlist = useCallback((id, productName = '') => {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); toast('Removed from wishlist', { icon: '💔' }); }
      else               { next.add(id);    toast.success('Saved to wishlist!');            }
      return next;
    });
  }, []);

  const isWishlisted = useCallback((id) => wishlist.has(id), [wishlist]);

  // ── Search ──────────────────────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <AppContext.Provider value={{
      darkMode, setDarkMode,
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      cartCount, cartTotal, isInCart,
      wishlist, toggleWishlist, isWishlisted,
      searchQuery, setSearchQuery,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
