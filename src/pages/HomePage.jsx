import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight, Sparkles, Shield, Truck, Star, Leaf,
  ChevronRight, Play, Award, Users, Package
} from 'lucide-react';
import { PRODUCTS, CATEGORIES, TESTIMONIALS, BUSINESSES } from '../data/products';
import { ProductCard, SkeletonCard, SectionHeading, FadeUp, StarRating } from '../components/ui';

// ── Hero ──────────────────────────────────────────────────────────────────────
const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, 80]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-stone-50 to-sage-50 dark:from-gray-950 dark:via-gray-950 dark:to-sage-950" />

      {/* Grain texture */}
      <div className="absolute inset-0 opacity-40 dark:opacity-20"
        style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")"}}
      />

      {/* Decorative blobs */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-brand-200/30 dark:bg-brand-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] bg-sage-200/40 dark:bg-sage-900/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/2 w-[300px] h-[300px] bg-brand-100/50 dark:bg-brand-900/5 rounded-full blur-2xl" />
      </motion.div>

      <div className="container-app relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-16 lg:py-24">

          {/* ── Text side ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 px-4 py-2 rounded-full text-xs font-semibold font-sans mb-6 border border-brand-200 dark:border-brand-800"
            >
              <Sparkles size={13} />
              500+ Independent Creators Across India
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight text-gray-900 dark:text-white"
            >
              Shop{' '}
              <em className="italic text-brand-500 not-italic">Small.</em>
              <br />
              Live{' '}
              <span className="relative">
                <span className="relative z-10">Richly.</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-brand-200/60 dark:bg-brand-700/40 -z-0 rounded" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-6 text-lg text-gray-600 dark:text-gray-400 font-sans leading-relaxed max-w-lg"
            >
              Discover handcrafted goods, local flavors, and the stories behind every product.
              Every purchase empowers a real maker.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              <Link to="/products" className="btn-brand text-sm px-7 py-3.5">
                Shop Now <ArrowRight size={15} />
              </Link>
              <Link to="/businesses" className="btn-outline text-sm px-7 py-3.5">
                Meet the Makers
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-gray-200 dark:border-gray-800"
            >
              {[
                { Icon: Shield,  text: 'Verified Sellers' },
                { Icon: Truck,   text: 'Free Shipping ₹499+' },
                { Icon: Star,    text: '4.8★ Avg Rating' },
                { Icon: Leaf,    text: 'Eco Packaging' },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 font-sans">
                  <Icon size={14} className="text-brand-500" />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Image mosaic ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:grid grid-cols-2 grid-rows-3 gap-3 h-[560px]"
          >
            {
              [
  { src: PRODUCTS[0]?.image, cls: 'row-span-2 rounded-3xl', alt: 'Ceramic mug' },
  { src: PRODUCTS[1]?.image, cls: 'rounded-2xl', alt: 'Honey' },
  { src: PRODUCTS[2]?.image, cls: 'rounded-2xl', alt: 'Kurta' },
  { src: PRODUCTS[0]?.image, cls: 'col-span-2 rounded-3xl', alt: 'Product' },
]
            .map((img, i) => (
              <div key={i} className={`${img.cls} overflow-hidden shadow-card`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-xs text-gray-400 font-sans">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-400 to-transparent" />
      </motion.div>
    </section>
  );
};

// ── Category section ──────────────────────────────────────────────────────────
const CategorySection = () => (
  <section className="py-16 md:py-20">
    <div className="container-app">
      <FadeUp>
        <SectionHeading
          eyebrow="Browse by Category"
          title="Find What You Love"
          subtitle="From hand-thrown pottery to single-origin coffee — explore curated collections."
        />
      </FadeUp>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
        {CATEGORIES.filter(c => c.id !== 'all').map((cat, i) => (
          <FadeUp key={cat.id} delay={i * 0.07}>
            <Link
              to={`/products?cat=${cat.id}`}
              className="group flex flex-col items-center gap-3 p-5 md:p-6 card card-hover text-center"
            >
              <div className="w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                {cat.emoji}
              </div>
              <div>
                <p className="text-sm font-semibold font-sans text-gray-900 dark:text-white">
                  {cat.label}
                </p>
                <p className="text-xs text-gray-400 font-sans mt-0.5">{cat.count} products</p>
              </div>
            </Link>
          </FadeUp>
        ))}
      </div>
    </div>
  </section>
);

// ── Featured products ─────────────────────────────────────────────────────────
const FeaturedProducts = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.data);
        setLoading(false);
      })
      .catch(err => console.log(err));
  }, []);

  const featured = products.filter(p => p.isFeatured);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="py-16 md:py-20 bg-stone-25 dark:bg-gray-900/30">
      <div className="container-app">
        <FadeUp>
          <SectionHeading
            eyebrow="Curated for You"
            title="Featured Products"
            subtitle="Handpicked by our team from India's most talented independent creators."
            align="left"
            action="/products"
            actionLabel="View all products"
          />
        </FadeUp>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {loading
            ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : featured.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)
          }
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link to="/products" className="btn-outline text-sm">
            View all products <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

// ── Impact counter ────────────────────────────────────────────────────────────
const ImpactSection = () => {
  const stats = [
    { icon: Package, number: '2,400+', label: 'Artisan Products', color: 'text-brand-400' },
    { icon: Users,   number: '500+',   label: 'Small Businesses', color: 'text-sage-400' },
    { icon: Award,   number: '₹2.4Cr', label: 'Paid to Makers',  color: 'text-amber-400' },
    { icon: Star,    number: '4.8',    label: 'Avg Star Rating',  color: 'text-rose-400' },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-sage-900 dark:bg-gray-900" />
      <div className="absolute inset-0 opacity-5"
        style={{backgroundImage:`url(${BUSINESSES[0].image})`,backgroundSize:'cover',backgroundPosition:'center'}}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-sage-900/95 to-sage-950 dark:from-gray-900/98 dark:to-gray-950" />

      <div className="container-app relative">
        <div className="text-center mb-12">
          <p className="eyebrow mb-3 text-brand-400">Our Impact</p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-white">
            Every Purchase Matters
          </h2>
          <p className="mt-4 text-gray-400 font-sans max-w-xl mx-auto text-sm">
            When you shop on Bazaaro, 85% of every sale goes directly to the maker. Here's what that means.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map(({ icon: Icon, number, label, color }, i) => (
            <FadeUp key={label} delay={i * 0.1}>
              <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className={`${color} mb-3 flex justify-center`}>
                  <Icon size={28} />
                </div>
                <div className="font-display text-4xl md:text-5xl font-semibold text-white mb-1">
                  {number}
                </div>
                <div className="text-sm text-gray-400 font-sans">{label}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

// ── Business highlights ───────────────────────────────────────────────────────
const BusinessHighlights = () => (
  <section className="py-16 md:py-20">
    <div className="container-app">
      <FadeUp>
        <SectionHeading
          eyebrow="Behind the Products"
          title="Meet Our Makers"
          subtitle="Real people with real stories — discover the humans behind what you buy."
          align="left"
          action="/businesses"
          actionLabel="Meet all makers"
        />
      </FadeUp>

      <div className="grid md:grid-cols-3 gap-5 md:gap-6">
        {BUSINESSES.slice(0, 3).map((biz, i) => (
          <FadeUp key={biz.id} delay={i * 0.1}>
            <Link to="/businesses" className="group relative block aspect-[4/3] rounded-2xl overflow-hidden shadow-card">
              <img
                src={biz.image}
                alt={biz.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 inset-x-0 p-5">
                <div className="flex items-center gap-2.5 mb-2">
                  <img
                    src={biz.avatar}
                    alt={biz.owner}
                    className="w-8 h-8 rounded-full object-cover border-2 border-white/60"
                    loading="lazy"
                  />
                  <span className="text-white/70 text-xs font-sans">{biz.owner}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{biz.name}</h3>
                <p className="text-white/60 text-xs font-sans mt-1 line-clamp-1">{biz.location}</p>
                <div className="flex items-center gap-1.5 mt-2 text-brand-300 text-xs font-semibold font-sans group-hover:gap-2.5 transition-all">
                  Read their story <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          </FadeUp>
        ))}
      </div>
    </div>
  </section>
);

// ── Testimonials ──────────────────────────────────────────────────────────────
const Testimonials = () => (
  <section className="py-16 md:py-20 bg-brand-50 dark:bg-gray-900">
    <div className="container-app">
      <FadeUp>
        <SectionHeading
          eyebrow="Customer Stories"
          title="Why People Love Bazaaro"
        />
      </FadeUp>

      <div className="grid md:grid-cols-3 gap-5 md:gap-6">
        {TESTIMONIALS.map((t, i) => (
          <FadeUp key={t.id} delay={i * 0.1}>
            <div className="card p-6 flex flex-col gap-4 h-full">
              {/* Stars */}
              <StarRating rating={t.rating} showCount={false} size="sm" />

              {/* Quote */}
              <blockquote className="font-sans text-sm text-gray-700 dark:text-gray-300 leading-relaxed flex-1 italic">
                "{t.text}"
              </blockquote>

              {/* Product badge */}
              <div className="text-[10px] font-sans text-brand-500 font-semibold bg-brand-50 dark:bg-brand-900/30 px-2.5 py-1 rounded-full w-fit border border-brand-100 dark:border-brand-800">
                {t.product}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-semibold font-sans text-gray-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-gray-400 font-sans">{t.location}</p>
                </div>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </div>
  </section>
);

// ── CTA banner ────────────────────────────────────────────────────────────────
const SellerCTA = () => (
  <section className="py-16 md:py-20">
    <div className="container-app">
      <div className="relative rounded-4xl overflow-hidden bg-gradient-to-br from-brand-500 to-brand-700 p-10 md:p-16 text-center">
        <div className="absolute inset-0 opacity-10"
          style={{backgroundImage:`url(${BUSINESSES[4].image})`,backgroundSize:'cover',backgroundPosition:'center'}}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/90 to-brand-800/95" />

        <div className="relative">
          <FadeUp>
            <p className="text-brand-200 text-xs font-semibold uppercase tracking-widest font-sans mb-3">Join 500+ Makers</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white mb-4">
              Are You a Maker?
            </h2>
            <p className="text-brand-100/80 font-sans max-w-lg mx-auto mb-8 text-sm leading-relaxed">
              Start selling your craft on Bazaaro. Free to join, fair commissions, and a community that genuinely cares about what you create.
            </p>
            <Link to="/businesses" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-600 rounded-full font-semibold font-sans text-sm hover:bg-brand-50 transition-all hover:shadow-xl hover:-translate-y-0.5">
              Start Selling Today <ArrowRight size={15} />
            </Link>
          </FadeUp>
        </div>
      </div>
    </div>
  </section>
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedProducts />
      <ImpactSection />
      <BusinessHighlights />
      <Testimonials />
      <SellerCTA />
    </>
  );
}
