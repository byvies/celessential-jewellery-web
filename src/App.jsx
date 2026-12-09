import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import FeedbackFab from './components/FeedbackFab';
import Footer from './components/Footer';
import MobileDrawer from './components/MobileDrawer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import About from './pages/About';
import Faqs from './pages/Faqs';
import Home from './pages/Home';
import Products from './pages/Products';

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  return (
    <>
      <ScrollToTop />
      <Navbar
        isDrawerOpen={isDrawerOpen}
        onToggleDrawer={() => setIsDrawerOpen((prev) => !prev)}
      />
      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/about" element={<About />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/products.html" element={<Navigate to="/products" replace />} />
        <Route path="/faqs.html" element={<Navigate to="/faqs" replace />} />
        <Route path="/about.html" element={<Navigate to="/about" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <FeedbackFab />
    </>
  );
}
