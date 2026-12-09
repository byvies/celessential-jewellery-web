import { Link } from 'react-router-dom';
import { INSTAGRAM_URL, SHOPEE_STORE_URL } from '../data/products';

export default function MobileDrawer({ isOpen, onClose }) {
  return (
    <div className={`nav-drawer${isOpen ? ' open' : ''}`} id="navDrawer">
      <button className="drawer-close" onClick={onClose} aria-label="Close menu">
        ✕
      </button>
      <Link to="/" onClick={onClose}>
        Home
      </Link>
      <Link to="/products" onClick={onClose}>
        Products
      </Link>
      <Link to="/faqs" onClick={onClose}>
        FAQs
      </Link>
      <Link to="/about" onClick={onClose}>
        About Us
      </Link>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="drawer-shopee"
        style={{ background: 'linear-gradient(135deg,#f9ece7,#e8d8cc)', marginTop: 0 }}
        onClick={onClose}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }}
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
        </svg>
        Instagram
      </a>
      <a
        href={SHOPEE_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="drawer-shopee"
        onClick={onClose}
      >
        Shop on Shopee
      </a>
    </div>
  );
}
