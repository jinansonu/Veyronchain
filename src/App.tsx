/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import IntroOverlay from './components/IntroOverlay';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import CollectionsHub from './pages/CollectionsHub';
import CollectionPage from './pages/CollectionPage';
import ProductPage from './pages/ProductPage';
import FounderDashboard from './pages/FounderDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="bg-background text-espresso antialiased overflow-x-hidden min-h-screen">
          <IntroOverlay />
          
          <div className="main-content min-h-screen bg-cream flex flex-col">
            <Header />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collections" element={<CollectionsHub />} />
                <Route path="/collections/:categoryId" element={<CollectionPage />} />
                <Route path="/products/:id" element={<ProductPage />} />
                <Route path="/admin" element={<FounderDashboard />} />
              </Routes>
            </div>
            <Footer />
          </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
