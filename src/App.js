import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext';

import Navbar  from './components/layout/Navbar';
import Footer  from './components/layout/Footer';

// Pages
import HomePage             from './pages/HomePage';
import ProductListingPage   from './pages/ProductListingPage';
import ProductDetailPage    from './pages/ProductDetailPage';
import CartPage             from './pages/CartPage';
import BusinessShowcasePage from './pages/BusinessShowcasePage';

// Page transition wrapper
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
};

// Animated routes
const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"            element={<PageWrapper><HomePage /></PageWrapper>} />
        <Route path="/products"    element={<PageWrapper><ProductListingPage /></PageWrapper>} />
        <Route path="/products/:id" element={<PageWrapper><ProductDetailPage /></PageWrapper>} />
        <Route path="/cart"        element={<PageWrapper><CartPage /></PageWrapper>} />
        <Route path="/businesses"  element={<PageWrapper><BusinessShowcasePage /></PageWrapper>} />
        <Route path="*" element={
          <PageWrapper>
            <div className="min-h-screen flex items-center justify-center text-center px-4">
              <div>
                <p className="text-7xl mb-6">🌿</p>
                <h1 className="font-display text-4xl font-semibold mb-3 text-gray-900 dark:text-white">Page Not Found</h1>
                <p className="text-gray-500 font-sans mb-6">The page you're looking for doesn't exist.</p>
                <a href="/" className="btn-brand">Go Home</a>
              </div>
            </div>
          </PageWrapper>
        } />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>

        {/* Global toast notifications */}
        <Toaster
          position="bottom-center"
          toastOptions={{
            duration: 2200,
            style: {
              fontFamily: '"DM Sans", system-ui, sans-serif',
              fontSize: '13px',
              fontWeight: '500',
              borderRadius: '99px',
              padding: '10px 18px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
            },
          }}
        />
      </BrowserRouter>
    </AppProvider>
  );
}
