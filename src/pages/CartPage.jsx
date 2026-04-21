import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Tag,
  Shield, Truck, ChevronRight, Gift, CreditCard
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard, FadeUp } from '../components/ui';
import { PRODUCTS } from '../data/products';

const CartItem = ({ item, onRemove, onUpdate }) => {
  const discount = item.originalPrice
    ? Math.round((1 - item.price / item.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -60, transition: { duration: 0.25 } }}
      className="card p-4 md:p-5 flex gap-4"
    >
      {/* Image */}
      <Link to={`/products/${item.id}`} className="flex-shrink-0">
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" loading="lazy" />
        </div>
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-500 font-sans mb-0.5">{item.seller}</p>
            <Link to={`/products/${item.id}`}>
              <h3 className="font-sans font-semibold text-gray-900 dark:text-white text-sm leading-snug hover:text-brand-600 transition-colors line-clamp-2">
                {item.name}
              </h3>
            </Link>
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all flex-shrink-0"
            aria-label="Remove"
          >
            <Trash2 size={14} />
          </button>
        </div>

        {/* Price + qty row */}
        <div className="flex items-center justify-between mt-3 gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-gray-900 dark:text-white font-sans">
              ₹{(item.price * item.quantity).toLocaleString('en-IN')}
            </span>
            {discount > 0 && (
              <span className="text-[11px] text-emerald-600 font-semibold font-sans bg-emerald-50 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded">
                -{discount}%
              </span>
            )}
          </div>

          {/* Quantity control */}
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-full p-0.5">
            <button
              onClick={() => onUpdate(item.id, item.quantity - 1)}
              className="w-7 h-7 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-sm hover:shadow-md transition-all text-gray-600 dark:text-gray-300"
            >
              <Minus size={11} />
            </button>
            <span className="w-7 text-center text-sm font-semibold font-sans text-gray-900 dark:text-white">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdate(item.id, item.quantity + 1)}
              className="w-7 h-7 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-sm hover:shadow-md transition-all text-gray-600 dark:text-gray-300"
            >
              <Plus size={11} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useApp();
  const [coupon, setCoupon] = React.useState('');
  const [couponApplied, setCouponApplied] = React.useState(false);

  const freeShippingThreshold = 41500;
  const shipping   = cartTotal >= freeShippingThreshold ? 0 : 4067;
  const discount   = couponApplied ? Math.round(cartTotal * 0.1) : 0;
  const total      = cartTotal + shipping - discount;
  const toFreeShip = freeShippingThreshold - cartTotal;
  const progress   = Math.min((cartTotal / freeShippingThreshold) * 100, 100);

  const suggestions = PRODUCTS.filter(p => !cart.some(c => c.id === p.id)).slice(0, 4);

  if (cart.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-20">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring' }}>
        <div className="w-24 h-24 bg-brand-100 dark:bg-brand-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={40} className="text-brand-400" />
        </div>
        <h2 className="font-display text-3xl font-semibold text-gray-900 dark:text-white mb-3">Your cart is empty</h2>
        <p className="text-gray-500 dark:text-gray-400 font-sans mb-8 max-w-sm">
          Explore our marketplace and discover something beautiful made by an independent creator.
        </p>
        <Link to="/products" className="btn-brand">Browse Products</Link>
      </motion.div>

      {/* Suggestions */}
      <div className="mt-16 w-full max-w-4xl">
        <h3 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-6">You might love</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {suggestions.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen py-8 md:py-10">
      <div className="container-app">
        {/* Header */}
        <FadeUp>
          <Link to="/products" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-500 transition-colors font-sans mb-4">
            <ArrowLeft size={14} /> Continue shopping
          </Link>
          <div className="flex items-center justify-between mb-6">
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white">
              Your Cart
              <span className="ml-3 text-lg font-sans font-normal text-gray-400">
                ({cart.reduce((s, i) => s + i.quantity, 0)} items)
              </span>
            </h1>
            <button
              onClick={clearCart}
              className="text-xs text-gray-400 hover:text-rose-500 transition-colors font-sans"
            >
              Clear all
            </button>
          </div>

          {/* Free shipping progress */}
          {cartTotal < freeShippingThreshold && (
            <div className="card p-4 mb-6 bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800">
              <div className="flex items-center justify-between text-sm font-sans mb-2">
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                  Add ₹{toFreeShip.toLocaleString('en-IN')} more for <strong>free shipping!</strong>
                </span>
                <span className="text-emerald-600 font-semibold">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-emerald-200 dark:bg-emerald-900 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full bg-emerald-500 rounded-full"
                />
              </div>
            </div>
          )}
        </FadeUp>

        <div className="grid lg:grid-cols-3 gap-7">
          {/* ── Items ── */}
          <div className="lg:col-span-2 space-y-3">
            <AnimatePresence>
              {cart.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={removeFromCart}
                  onUpdate={updateQuantity}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* ── Order summary ── */}
          <FadeUp delay={0.15} className="lg:col-span-1">
            <div className="card p-5 md:p-6 sticky top-24">
              <h2 className="font-display text-xl font-semibold text-gray-900 dark:text-white mb-5">
                Order Summary
              </h2>

              {/* Line items */}
              <div className="space-y-3 text-sm font-sans">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  {shipping === 0
                    ? <span className="text-emerald-600 font-semibold">Free</span>
                    : <span>₹{shipping.toLocaleString('en-IN')}</span>
                  }
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Coupon (BAZAARO10)</span>
                    <span>-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              {/* Coupon */}
              <div className="flex gap-2 my-4">
                <div className="relative flex-1">
                  <Tag size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={coupon}
                    onChange={e => setCoupon(e.target.value.toUpperCase())}
                    placeholder="Coupon code"
                    className="input-base pl-8 py-2.5 text-sm"
                  />
                </div>
                <button
                  onClick={() => { if (coupon === 'BAZAARO10') setCouponApplied(true); }}
                  className="px-3.5 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-semibold font-sans rounded-xl transition-all hover:opacity-80"
                >
                  Apply
                </button>
              </div>

              {/* Total */}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-4 mb-5">
                <div className="flex justify-between font-semibold text-base font-sans">
                  <span className="text-gray-900 dark:text-white">Total</span>
                  <span className="text-gray-900 dark:text-white">₹{total.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-xs text-gray-400 font-sans mt-1">Incl. all taxes</p>
              </div>

              {/* Checkout button */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="btn-brand w-full justify-center py-4 rounded-2xl text-base mb-3"
              >
                <CreditCard size={16} /> Proceed to Checkout
              </motion.button>

              {/* Security */}
              <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 font-sans">
                <Shield size={11} /> Secured by 256-bit SSL encryption
              </div>

              {/* Sellers */}
              <div className="mt-5 pt-5 border-t border-gray-100 dark:border-gray-800">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-sans mb-3">You're supporting</p>
                {[...new Set(cart.map(i => i.seller))].map(seller => (
                  <div key={seller} className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0" />
                    <span className="text-xs text-gray-600 dark:text-gray-400 font-sans">{seller}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* You might also like */}
        {suggestions.length > 0 && (
          <div className="mt-16">
            <h3 className="font-display text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              You might also love
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {suggestions.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
