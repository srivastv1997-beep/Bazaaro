import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MapPin, Star, Package, CheckCircle, ArrowRight,
  ExternalLink, Instagram, ShoppingBag, TrendingUp
} from 'lucide-react';
import { BUSINESSES, PRODUCTS } from '../data/products';
import { ProductCard, SectionHeading, FadeUp } from '../components/ui';

const BusinessCard = ({ biz, index }) => (
  <FadeUp delay={index * 0.08}>
    <article className="card card-hover group overflow-hidden">
      {/* Cover image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={biz.image}
          alt={biz.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-semibold rounded-full capitalize border border-white/20 font-sans">
            {biz.category}
          </span>
        </div>

        {/* Verified */}
        {biz.verified && (
          <div className="absolute top-3 left-3">
            <span className="flex items-center gap-1 px-2 py-1 bg-emerald-500/90 backdrop-blur-sm text-white text-[10px] font-bold rounded-full font-sans">
              <CheckCircle size={10} /> Verified
            </span>
          </div>
        )}

        {/* Est. year */}
        <div className="absolute bottom-3 right-3 text-white/60 text-[10px] font-sans">
          Est. {biz.founded}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <div className="relative">
            <img
              src={biz.avatar}
              alt={biz.owner}
              className="w-11 h-11 rounded-full object-cover border-2 border-gray-100 dark:border-gray-800 shadow-sm"
              loading="lazy"
            />
            {biz.verified && (
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                <CheckCircle size={9} className="text-white" />
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-sans font-bold text-gray-900 dark:text-white text-sm">{biz.name}</h3>
            </div>
            <p className="text-xs text-gray-500 font-sans">{biz.owner}</p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-sans mb-3">
          <MapPin size={12} className="text-brand-400" />
          {biz.location}
        </div>

        {/* Story */}
        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3 font-sans mb-4">
          {biz.story}
        </p>

        {/* Stats row */}
        <div className="flex items-center gap-4 text-xs font-sans mb-4 py-3 border-y border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-1 text-amber-500">
            <Star size={12} className="fill-amber-400" />
            <span className="font-semibold text-gray-900 dark:text-white">{biz.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <Package size={11} className="text-brand-400" />
            {biz.productCount} products
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <ShoppingBag size={11} className="text-sage-500" />
            {biz.salesCount.toLocaleString()} sales
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {biz.tags.map(tag => (
            <span key={tag} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded-full text-[10px] font-sans">
              #{tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Link
          to={`/products?cat=${biz.category}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 border border-brand-400 text-brand-500 hover:bg-brand-500 hover:text-white rounded-xl text-xs font-semibold font-sans transition-all duration-200"
        >
          View Products <ArrowRight size={12} />
        </Link>
      </div>
    </article>
  </FadeUp>
);

const CAT_FILTERS = [
  { id: 'all',      label: 'All Makers' },
  { id: 'handmade', label: 'Handmade'   },
  { id: 'food',     label: 'Food'       },
  { id: 'clothing', label: 'Clothing'   },
  { id: 'wellness', label: 'Wellness'   },
];

export default function BusinessShowcasePage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? BUSINESSES
    : BUSINESSES.filter(b => b.category === activeCategory);

  const featuredProducts = PRODUCTS.filter(p => p.isFeatured).slice(0, 4);

  return (
    <div className="min-h-screen py-8 md:py-10">
      <div className="container-app">

        {/* ── Hero header ── */}
        <FadeUp>
          <div className="text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            <p className="eyebrow mb-3">Maker Stories</p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-gray-900 dark:text-white mb-4">
              Small Businesses,<br />
              <em className="italic text-brand-500">Big Dreams.</em>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
              Every product on Bazaaro has a story. Here are the people whose passion, craft, and determination are behind what you buy.
            </p>
          </div>
        </FadeUp>

        {/* ── Mission strip ── */}
        <FadeUp delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {[
              { icon: '🤝', title: 'Direct Support',  desc: '85% of every sale goes directly to the maker — not to middlemen.' },
              { icon: '🌍', title: 'Local Impact',    desc: 'Every purchase supports a local economy and a real community.' },
              { icon: '♻️', title: 'Sustainable',     desc: 'We prioritize eco-conscious packaging and ethical production.' },
            ].map((item, i) => (
              <div key={item.title} className="card p-5 flex items-start gap-4">
                <div className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <h4 className="font-semibold font-sans text-gray-900 dark:text-white text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* ── Category filter ── */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-7">
          {CAT_FILTERS.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`chip ${activeCategory === cat.id ? 'chip-active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── Business grid ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {filtered.map((biz, i) => (
            <BusinessCard key={biz.id} biz={biz} index={i} />
          ))}
        </div>

        {/* ── Featured products ── */}
        <section className="mb-20">
          <FadeUp>
            <SectionHeading
              eyebrow="From Their Hands to Your Home"
              title="Shop Their Products"
              subtitle="Discover the items these makers are most proud of."
            />
          </FadeUp>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {featuredProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>

        {/* ── Sell CTA ── */}
        <FadeUp>
          <div className="relative rounded-4xl overflow-hidden bg-gradient-to-br from-sage-800 to-sage-950 dark:from-gray-900 dark:to-gray-950 p-10 md:p-16 text-center">
            <div className="absolute inset-0 opacity-10" style={{backgroundImage:`url(${BUSINESSES[4].image})`,backgroundSize:'cover',backgroundPosition:'center'}} />
            <div className="absolute inset-0 bg-gradient-to-br from-sage-800/90 to-sage-950/98" />
            <div className="relative text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold font-sans mb-5 text-white/80">
                <TrendingUp size={12} /> Join 500+ Makers
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
                Are You a Maker?
              </h2>
              <p className="text-white/60 font-sans max-w-md mx-auto mb-8 text-sm leading-relaxed">
                Start selling your craft on Bazaaro. Free to join, fair 15% commission, and a community that genuinely cares about what you create.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-sage-800 rounded-full font-semibold font-sans text-sm hover:bg-brand-50 hover:text-brand-700 transition-all hover:shadow-xl hover:-translate-y-0.5"
              >
                Start Selling Today <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}
