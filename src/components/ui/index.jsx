import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Check, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

// ── Animated entrance wrapper ─────────────────────────────────────────────────
export const FadeUp = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

// ── Star rating ───────────────────────────────────────────────────────────────
export const StarRating = ({ rating, reviewCount, size = 'sm', showCount = true }) => {
  const sizes = { xs: 11, sm: 13, md: 15, lg: 17 };
  const px = sizes[size] || 13;
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1,2,3,4,5].map(i => {
          const filled = i <= Math.floor(rating);
          const half   = !filled && i - rating < 1;
          return (
            <Star
              key={i}
              size={px}
              className={filled || half
                ? 'text-amber-400 fill-amber-400'
                : 'text-gray-300 dark:text-gray-600 fill-transparent'}
            />
          );
        })}
      </div>
      {showCount && reviewCount !== undefined && (
        <span className="text-xs text-gray-500 dark:text-gray-400 font-sans">
          {rating ? rating.toFixed(1) : "0.0"} ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
};

// ── Product badge ─────────────────────────────────────────────────────────────
const BADGE_STYLES = {
  'Bestseller':   'bg-amber-50  text-amber-700  border-amber-200  dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
  'Sale':         'bg-rose-50   text-rose-700   border-rose-200   dark:bg-rose-900/30  dark:text-rose-400  dark:border-rose-800',
  'New':          'bg-sky-50    text-sky-700    border-sky-200    dark:bg-sky-900/30   dark:text-sky-400   dark:border-sky-800',
  'Organic':      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800',
  'Limited':      'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800',
  'Trending':     'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-900/30 dark:text-violet-400 dark:border-violet-800',
  'Artisan Pick': 'bg-brand-50  text-brand-700  border-brand-200  dark:bg-brand-900/30 dark:text-brand-400  dark:border-brand-800',
};

export const Badge = ({ label }) => {
  if (!label) return null;
  const cls = BADGE_STYLES[label] || 'bg-gray-100 text-gray-600 border-gray-200';
  return (
    <span className={`badge border text-[10px] tracking-wide font-semibold px-2 py-0.5 ${cls}`}>
      {label}
    </span>
  );
};

// ── Skeleton card ─────────────────────────────────────────────────────────────
export const SkeletonCard = () => (
  <div className="card overflow-hidden">
    <div className="skeleton aspect-square w-full" />
    <div className="p-4 space-y-2.5">
      <div className="skeleton h-3 w-24 rounded" />
      <div className="skeleton h-4 w-4/5 rounded" />
      <div className="skeleton h-3 w-32 rounded" />
      <div className="flex items-center justify-between mt-3">
        <div className="skeleton h-5 w-20 rounded" />
        <div className="skeleton h-8 w-8 rounded-full" />
      </div>
    </div>
  </div>
);

// ── Product card ──────────────────────────────────────────────────────────────
export const ProductCard = ({ product, index = 0 }) => {
  const { addToCart, toggleWishlist, isWishlisted, isInCart } = useApp();
  const [cartAdded, setCartAdded] = React.useState(false);
  const wishlisted = isWishlisted(product.id);
  const inCart     = isInCart(product.id);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleCart = (e) => {
    e.preventDefault();
    addToCart(product);
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 1500);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="card card-hover group relative flex flex-col overflow-hidden"
    >
      {/* ── Image area ── */}
      <div className="relative aspect-square img-zoom bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <Link to={`/products/${product.id}`} className="block h-full">
          <img
  src={product.image}
  alt={product.name}
  className="w-full h-full object-cover"
  onError={(e) => {
    e.target.src = "https://via.placeholder.com/300";
  }}
/>
        </Link>

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && <Badge label={product.badge} />}
          {product.isNew && !product.badge && <Badge label="New" />}
        </div>

        {/* Discount bubble */}
        {discount > 0 && (
          <div className="absolute top-3 right-10 w-10 h-10 bg-rose-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold leading-tight text-center">
            -{discount}%
          </div>
        )}

        {/* Wishlist */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm shadow-sm ${
            wishlisted
              ? 'bg-rose-500 text-white shadow-lg'
              : 'bg-white/80 dark:bg-gray-900/80 text-gray-500 hover:text-rose-500'
          }`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={14} className={wishlisted ? 'fill-white' : ''} />
        </motion.button>

        {/* Low stock */}
        {product.stock <= 7 && (
          <div className="absolute bottom-0 inset-x-0 py-1.5 px-3 bg-gradient-to-t from-black/60 to-transparent">
            <span className="text-[10px] text-white/90 font-medium">
              Only {product.stock} left
            </span>
          </div>
        )}
      </div>

      {/* ── Info ── */}
      <div className="p-4 flex flex-col flex-1 gap-1.5">
        {/* Seller */}
        <Link
          to={`/businesses`}
          className="text-[11px] font-semibold text-brand-500 hover:text-brand-600 uppercase tracking-wider font-sans transition-colors"
          onClick={e => e.stopPropagation()}
        >
          {product.seller}
        </Link>

        {/* Name */}
        <Link to={`/products/${product.id}`}>
          <h3 className="font-sans font-semibold text-gray-900 dark:text-white text-sm leading-snug hover:text-brand-600 dark:hover:text-brand-400 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <StarRating rating={product.rating} reviewCount={product.reviewCount} size="xs" />

        {/* Short desc — visible on hover */}
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-sans">
          {product.shortDesc}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-baseline gap-1.5">
            <span className="font-semibold text-gray-900 dark:text-white font-sans">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through font-sans">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleCart}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
              cartAdded || inCart
                ? 'bg-emerald-500 text-white shadow-md'
                : 'bg-brand-500 hover:bg-brand-600 text-white shadow-brand hover:shadow-brand-lg'
            }`}
            aria-label="Add to cart"
          >
            {cartAdded ? <Check size={15} /> : <ShoppingCart size={15} />}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
};

// ── Section heading ───────────────────────────────────────────────────────────
export const SectionHeading = ({
  eyebrow, title, subtitle, align = 'center', action, actionLabel = 'View all'
}) => (
  <div className={`mb-8 md:mb-12 ${align === 'center' ? 'text-center' : 'flex items-end justify-between gap-4'}`}>
    <div className={align === 'left' ? '' : ''}>
      {eyebrow && <p className="eyebrow mb-2 md:mb-3">{eyebrow}</p>}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 dark:text-white tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-gray-500 dark:text-gray-400 font-sans max-w-xl text-sm md:text-base leading-relaxed mx-auto">
          {subtitle}
        </p>
      )}
    </div>
    {action && (
      <Link
        to={action}
        className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold font-sans text-brand-500 hover:text-brand-600 transition-colors whitespace-nowrap group"
      >
        {actionLabel}
        <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
      </Link>
    )}
  </div>
);

// ── Pagination ────────────────────────────────────────────────────────────────
export const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="btn-ghost disabled:opacity-30 disabled:cursor-not-allowed px-3"
      >
        ← Prev
      </button>

      <div className="flex items-center gap-1">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`w-9 h-9 rounded-lg text-sm font-medium font-sans transition-all ${
              p === page
                ? 'bg-brand-500 text-white shadow-brand'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="btn-ghost disabled:opacity-30 disabled:cursor-not-allowed px-3"
      >
        Next →
      </button>
    </div>
  );
};

// ── Empty state ───────────────────────────────────────────────────────────────
export const EmptyState = ({ icon = '🔍', title, subtitle, action, actionLabel }) => (
  <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="font-display text-2xl font-semibold text-gray-900 dark:text-white mb-2">
      {title}
    </h3>
    {subtitle && (
      <p className="text-gray-500 dark:text-gray-400 font-sans text-sm max-w-xs">{subtitle}</p>
    )}
    {action && (
      <button onClick={action} className="btn-brand mt-6 text-sm">
        {actionLabel}
      </button>
    )}
  </div>
);
