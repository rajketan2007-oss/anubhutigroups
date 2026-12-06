import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import QuoteModal from './components/QuoteModal';
import ErrorBoundary from './components/ErrorBoundary';

import Home from './pages/Home';
import Construction from './pages/Construction';
import Realtor from './pages/Realtor';
import Interiors from './pages/Interiors';
import Hospitality from './pages/Hospitality';
import AboutContact from './pages/AboutContact';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import NotFound from './pages/NotFound';

const RouteScrollHandler = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <RouteScrollHandler />
      <Navbar />

      <main style={{ flex: 1 }}>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/construction" element={<Construction />} />
            <Route path="/realtor" element={<Realtor />} />
            <Route path="/interiors" element={<Interiors />} />
            <Route path="/hospitality" element={<Hospitality />} />
            <Route path="/about-contact" element={<AboutContact />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>

      <Footer />

      {/* Floating Interactive Controls */}
      <div className="floating-widgets">
        <BackToTop />
        <WhatsAppButton />
      </div>
      <QuoteModal />
    </div>
  );
}

export default App;
