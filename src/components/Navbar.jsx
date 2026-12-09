import { Link, NavLink } from 'react-router-dom';
import { INSTAGRAM_URL, SHOPEE_STORE_URL } from '../data/products';

export default function Navbar({ isDrawerOpen, onToggleDrawer }) {
  return (
    <nav>
      <Link className="logo" to="/">
        Celessential Jewellery
      </Link>
      <ul>
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-active' : undefined)}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={({ isActive }) => (isActive ? 'nav-active' : undefined)}>
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/faqs" className={({ isActive }) => (isActive ? 'nav-active' : undefined)}>
            FAQs
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-active' : undefined)}>
            About Us
          </NavLink>
        </li>
        <li>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-instagram"
            aria-label="Instagram"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
            </svg>
            <span>Instagram</span>
          </a>
        </li>
        <li>
          <a
            href={SHOPEE_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-shopee"
          >
            Shop on Shopee
          </a>
        </li>
      </ul>
      <button
        className={`nav-hamburger${isDrawerOpen ? ' open' : ''}`}
        id="hamburger"
        onClick={onToggleDrawer}
        aria-label="Menu"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
