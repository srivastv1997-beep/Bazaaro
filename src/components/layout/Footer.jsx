import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Globe, Share2, Rss, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-sage-950 dark:bg-gray-950 text-white overflow-hidden mt-20">
      {/* Decorative top wave */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

      <div className="container-app pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-2.5 mb-4 w-fit">
              <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center">
                <Sprout size={15} className="text-white" />
              </div>
              <span className="font-display text-xl font-semibold">Bazaaro</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed font-sans max-w-xs">
              A curated marketplace empowering India's independent makers, farmers, and artisans to share their craft with a discerning audience.
            </p>
            {/* Social links */}
            <div className="flex gap-2.5 mt-6">
              {[
                { Icon: Globe, href: "#", label: "Website" },
                { Icon: Share2, href: "#", label: "Share" },
                { Icon: Rss, href: "#", label: "Feed" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-500 flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold font-sans text-gray-200 mb-4 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'All Products',   to: '/products' },
                { label: 'Handmade',       to: '/products?cat=handmade' },
                { label: 'Food & Drink',   to: '/products?cat=food' },
                { label: 'Clothing',       to: '/products?cat=clothing' },
                { label: 'Wellness',       to: '/products?cat=wellness' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-gray-400 hover:text-white transition-colors font-sans">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold font-sans text-gray-200 mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {['About Us', 'Our Mission', 'Sell With Us', 'Blog', 'Careers', 'Press'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors font-sans">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold font-sans text-gray-200 mb-4 uppercase tracking-wider">Support</h4>
            <ul className="space-y-2.5">
              {['Help Center', 'Track Order', 'Returns', 'Shipping Info', 'Size Guide', 'Contact Us'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors font-sans">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold font-sans text-gray-200 mb-4 uppercase tracking-wider">Newsletter</h4>
            <p className="text-xs text-gray-400 mb-3 font-sans leading-relaxed">
              New makers, curated drops, and stories from the field — weekly.
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-3 py-2.5 bg-white/10 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 font-sans focus:outline-none focus:ring-1 focus:ring-brand-400 transition-all"
              />
              <button className="w-full py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold font-sans rounded-lg transition-colors flex items-center justify-center gap-2">
                Subscribe <ArrowRight size={13} />
              </button>
            </div>

            {/* Contact mini */}
            <div className="mt-5 space-y-2">
              <a href="mailto:hello@bazaaro.in" className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors font-sans">
                <Mail size={13} className="text-brand-400" /> hello@bazaaro.in
              </a>
              <div className="flex items-center gap-2 text-xs text-gray-400 font-sans">
                <MapPin size={13} className="text-brand-400" /> Indiranagar, Bangalore
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500 font-sans">
            © {new Date().getFullYear()} Bazaaro Technologies Pvt. Ltd. Made with ♥ for small businesses.
          </p>
          <div className="flex items-center gap-5">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map(item => (
              <a key={item} href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors font-sans">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
