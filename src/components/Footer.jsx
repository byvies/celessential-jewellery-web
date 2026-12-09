import { Link, useLocation } from 'react-router-dom';
import { SHOPEE_STORE_URL } from '../data/products';

export default function Footer() {
  const { pathname } = useLocation();

  return (
    <footer>
      <div className="footer-logo">Celessential Jewellery</div>
      <p>© 2026 Celessential Jewellery · All rights reserved</p>
      <div className="footer-links">
        {pathname !== '/' && <Link to="/">Home</Link>}
        {pathname !== '/products' && <Link to="/products">Products</Link>}
        {pathname !== '/faqs' && <Link to="/faqs">FAQs</Link>}
        {pathname !== '/about' && <Link to="/about">About</Link>}
        <a href={SHOPEE_STORE_URL} target="_blank" rel="noopener noreferrer">
          Shopee
        </a>
      </div>
    </footer>
  );
}
