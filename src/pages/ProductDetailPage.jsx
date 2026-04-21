import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Heart, ArrowLeft, Shield, Truck, RotateCcw,
  ChevronRight, Minus, Plus, Check, Package, Star, Share2, ZoomIn
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { StarRating, Badge, ProductCard, FadeUp } from '../components/ui';
import { useApp } from '../context/AppContext';

const SAMPLE_REVIEWS = [
  { id:1, name:'Priya S.', avatar:'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&q=70', rating:5, date:'Jan 15, 2025', title:'Absolutely perfect', text:"The glaze is stunning — a deep ocean blue that shifts in different light. It's become my daily morning companion. Packaged with such care too." },
  { id:2, name:'Rahul M.', avatar:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=70', rating:4, date:'Dec 28, 2024', title:'Great quality, minor note', text:'Well-packaged, arrived safely in 4 days. The weight feels genuinely premium. Docking one star only because the shade was slightly different from the photo — still beautiful.' },
  { id:3, name:'Ananya K.', avatar:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=70', rating:5, date:'Nov 12, 2024', title:'Gift-worthy craftsmanship', text:'Gave two of these as gifts. Both recipients were genuinely moved by the artistry. You can tell it was made by someone who cares deeply about their craft.' },
];

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isWishlisted } = useApp();

  const product = PRODUCTS.find(p => p.id === Number(id));
  const related = PRODUCTS.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);

  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity]       = useState(1);
  const [addedState, setAddedState]   = useState(false); // false | 'loading' | 'done'
  const [activeTab, setActiveTab]     = useState('description');

  const wishlisted = isWishlisted(product?.id);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center py-20">
        <div className="text-5xl mb-4">😕</div>
        <h2 className="font-display text-2xl font-semibold mb-3 text-gray-900 dark:text-white">Product not found</h2>
        <Link to="/products" className="btn-brand text-sm">Browse all products</Link>
      </div>
    </div>
  );

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    setAddedState('loading');
    setTimeout(() => {
      addToCart(product, quantity);
      setAddedState('done');
      setTimeout(() => setAddedState(false), 2000);
    }, 400);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container-app">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-400 font-sans mb-8">
          <Link to="/" className="hover:text-brand-500 transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" className="hover:text-brand-500 transition-colors">Products</Link>
          <ChevronRight size={12} />
          <span className="text-gray-600 dark:text-gray-300 line-clamp-1 max-w-xs">{product.name}</span>
        </nav>

        {/* ── Main grid ── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-16">

          {/* ── Images ── */}
          <FadeUp>
            <div className="space-y-3">
              {/* Main image */}
              <div className="relative group rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-square shadow-card">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImg}
                    src={product.images[selectedImg]}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </AnimatePresence>

                {/* Badge overlay */}
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <Badge label={product.badge} />
                  </div>
                )}

                {/* Zoom hint */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                    <ZoomIn size={14} />
                  </div>
                </div>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2.5">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImg(i)}
                      className={`relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden transition-all duration-200 ${
                        selectedImg === i
                          ? 'ring-2 ring-brand-500 ring-offset-2 dark:ring-offset-gray-950'
                          : 'opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </FadeUp>

          {/* ── Product info ── */}
          <FadeUp delay={0.1}>
            <div className="space-y-5">
              {/* Seller */}
              <div className="flex items-center justify-between">
                <Link to="/businesses" className="text-xs font-bold uppercase tracking-[0.15em] text-brand-500 hover:text-brand-600 transition-colors font-sans">
                  {product.seller}
                </Link>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                  }}
                  className="btn-ghost p-2 rounded-xl"
                  aria-label="Share"
                >
                  <Share2 size={16} />
                </button>
              </div>

              {/* Name */}
              <h1 className="font-display text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <StarRating rating={product.rating} reviewCount={product.reviewCount} size="md" />
                <span className="text-xs text-gray-400 font-sans">·</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-sans">
                  {product.stock} in stock
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 py-2">
                <span className="font-display text-4xl font-semibold text-gray-900 dark:text-white">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through font-sans">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="badge bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs font-bold">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>

              {/* Short description */}
              <p className="text-gray-600 dark:text-gray-400 font-sans text-sm leading-relaxed">
                {product.shortDesc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <span key={tag} className="text-xs px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full font-sans">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px bg-gray-100 dark:bg-gray-800" />

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium font-sans text-gray-700 dark:text-gray-300">Quantity</span>
                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-full p-1">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm text-gray-700 dark:text-gray-200"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="w-8 text-center font-semibold text-gray-900 dark:text-white font-sans">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm text-gray-700 dark:text-gray-200"
                  >
                    <Plus size={13} />
                  </button>
                </div>
                <span className="text-xs text-gray-400 font-sans">{product.stock} available</span>
              </div>

              {/* CTA buttons */}
              <div className="flex gap-3">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAddToCart}
                  disabled={addedState === 'loading'}
                  className={`flex-1 flex items-center justify-center gap-2.5 py-4 rounded-2xl font-semibold font-sans text-sm transition-all duration-300 ${
                    addedState === 'done'
                      ? 'bg-emerald-500 text-white shadow-lg'
                      : 'btn-brand py-4 rounded-2xl flex-1'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {addedState === 'done' ? (
                      <motion.span key="done" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2">
                        <Check size={16} /> Added to Cart!
                      </motion.span>
                    ) : addedState === 'loading' ? (
                      <motion.span key="loading" className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Adding…
                      </motion.span>
                    ) : (
                      <motion.span key="idle" className="flex items-center gap-2">
                        <ShoppingCart size={16} /> Add to Cart
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleWishlist(product.id)}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-200 ${
                    wishlisted
                      ? 'border-rose-400 bg-rose-50 dark:bg-rose-900/20 text-rose-500'
                      : 'border-gray-200 dark:border-gray-700 text-gray-400 hover:border-rose-300 hover:text-rose-400'
                  }`}
                >
                  <Heart size={20} className={wishlisted ? 'fill-rose-500 text-rose-500' : ''} />
                </motion.button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { Icon: Shield,    label: 'Verified Seller',    sub: 'By Bazaaro team' },
                  { Icon: Truck,     label: '3–5 Day Delivery',   sub: 'Free above ₹499' },
                  { Icon: RotateCcw, label: '7-Day Returns',      sub: 'No questions asked' },
                ].map(({ Icon, label, sub }) => (
                  <div key={label} className="flex flex-col items-center text-center gap-1 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                    <Icon size={17} className="text-brand-500" />
                    <span className="text-xs font-semibold font-sans text-gray-900 dark:text-white">{label}</span>
                    <span className="text-[10px] text-gray-400 font-sans">{sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* ── Tabs: Description / Specs / Reviews ── */}
        <div className="mb-16">
          <div className="flex gap-1 border-b border-gray-200 dark:border-gray-800 mb-8 overflow-x-auto scrollbar-hide">
            {['description', 'specifications', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium font-sans capitalize whitespace-nowrap transition-all relative ${
                  activeTab === tab
                    ? 'text-brand-600 dark:text-brand-400'
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'description' && (
                <p className="text-gray-600 dark:text-gray-400 font-sans leading-relaxed max-w-2xl">
                  {product.description}
                </p>
              )}

              {activeTab === 'specifications' && product.specifications && (
                <div className="max-w-lg">
                  <table className="w-full text-sm font-sans">
                    <tbody>
                      {Object.entries(product.specifications).map(([key, val], i) => (
                        <tr key={key} className={i % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/50' : ''}>
                          <td className="py-3 px-4 font-medium text-gray-600 dark:text-gray-400 rounded-l-lg w-40">{key}</td>
                          <td className="py-3 px-4 text-gray-900 dark:text-white rounded-r-lg">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4 max-w-2xl">
                  {SAMPLE_REVIEWS.map((r, i) => (
                    <FadeUp key={r.id} delay={i * 0.08}>
                      <div className="card p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <img src={r.avatar} alt={r.name} className="w-9 h-9 rounded-full object-cover" loading="lazy" />
                            <div>
                              <p className="text-sm font-semibold font-sans text-gray-900 dark:text-white">{r.name}</p>
                              <p className="text-xs text-gray-400 font-sans">{r.date}</p>
                            </div>
                          </div>
                          <StarRating rating={r.rating} showCount={false} size="xs" />
                        </div>
                        <p className="font-semibold text-sm font-sans text-gray-900 dark:text-white mb-1">{r.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 font-sans leading-relaxed">{r.text}</p>
                      </div>
                    </FadeUp>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Related products ── */}
        {related.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">
                You Might Also Love
              </h2>
              <Link to="/products" className="text-sm text-brand-500 hover:text-brand-600 font-semibold font-sans transition-colors">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
