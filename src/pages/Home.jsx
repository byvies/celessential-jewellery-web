import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { FEATURED_PRODUCTS, INSTAGRAM_URL, SHOPEE_STORE_URL } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';

const REVIEWS = [
  {
    text: '"perfect size for my phone, looks even prettier up close."',
    author: 'nurz75',
    item: 'wave to earth Inspired Beaded · Shopee',
  },
  {
    text: '"I love the charm and earrings so much"',
    author: 'aisyahfifi05',
    item: 'Cute Cherry · Shopee',
  },
  {
    text: '"AAAA the keychain is adorableee 🥺 will definitely buy more"',
    author: 'amalyae',
    item: 'y2k Handmade Aesthetic · Shopee',
  },
  {
    text: '"i asked for a completely new design and the seller responded fast and adhered to all instructions"',
    author: 'Anonymous',
    item: 'Aesthetic Pastel · Shopee',
  },
  {
    text: '"i really love the chain and seller put much effort in packaging 💝 really love it :)"',
    author: 'Anonymous',
    item: 'Elegant Pearl Heart Beaded · Shopee',
  },
];

export default function Home() {
  usePageMeta(
    'Celessential Jewellery — Affordable, Aesthetic Jewellery from RM 8 | Malaysia',
    'Shop handpicked, aesthetic jewellery from Celessential — bracelets, keychains, earrings, necklaces & sets starting from RM 8. A small Malaysian brand on Shopee.'
  );

  const marqueeItems = [
    'Celessential Jewellery',
    'Aesthetic & Affordable',
    'Free Shipping on Shopee',
    'Under RM 40',
    'New Arrivals Coming Soon',
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <div className="hero-eyebrow">Handpicked · Affordable · Aesthetic</div>
          <h1>
            Wear a little
            <br />
            <em>celestial magic</em>
            <br />
            every day
          </h1>
          <p className="hero-desc">
            Delicate jewellery crafted for everyday dreamers. Elegant pieces under RM 40 — because
            beauty should never break the bank.
          </p>
          <div className="hero-cta">
            <Link to="/products" className="btn-primary">
              Explore Collection
            </Link>
            <button
              className="btn-ghost"
              onClick={() => window.open(SHOPEE_STORE_URL, '_blank', 'noopener,noreferrer')}
            >
              Shop on Shopee
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-grid">
            <div className="hero-photo">
              <img src="/images/hero-photo-1.webp" alt="Celessential jewellery photo 1" />
            </div>
            <div className="hero-photo">
              <img src="/images/hero-photo-2.webp" alt="Celessential jewellery photo 2" />
            </div>
            <div className="hero-photo">
              <img src="/images/hero-photo-3.jpeg" alt="Celessential jewellery photo 3" />
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-strip">
        {[0, 1].map((dup) => (
          <div className="marquee-inner" key={dup}>
            {marqueeItems.map((text) => (
              <Fragment key={`${dup}-${text}`}>
                <span>{text}</span>
                <span className="dot">✦</span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>

      {/* Featured */}
      <section className="featured">
        <div className="section-header">
          <h2 className="section-title">
            Featured
            <br />
            <em>Pieces</em>
          </h2>
          <Link to="/products" className="section-link">
            View All Products →
          </Link>
        </div>
        <div className="product-grid">
          {FEATURED_PRODUCTS.map((item) => (
            <ProductCard
              key={item.shopeeUrl}
              name={item.name}
              typeLabel={item.typeLabel}
              price={item.price}
              shopeeUrl={item.shopeeUrl}
              img={item.img}
              gradient={item.gradient}
            />
          ))}
        </div>
      </section>

      {/* Aesthetic Band */}
      <section className="aesthetic-band">
        <div>
          <p className="hero-eyebrow" style={{ marginBottom: '1rem' }}>
            Why Celessential
          </p>
          <h2 className="tagline">
            Made for
            <br />
            everyday
            <br />
            <em>moments</em>
          </h2>
        </div>
        <div className="pillars">
          <div className="pillar">
            <div className="pillar-icon">✦</div>
            <div className="pillar-text">
              <h4>Budget-Friendly Beauty</h4>
              <p>All pieces priced under RM 40, so looking gorgeous never costs a fortune.</p>
            </div>
          </div>
          <div className="pillar">
            <div className="pillar-icon">◇</div>
            <div className="pillar-text">
              <h4>Curated Aesthetic</h4>
              <p>Each piece is thoughtfully selected to match soft, romantic, and timeless styles.</p>
            </div>
          </div>
          <div className="pillar">
            <div className="pillar-icon">○</div>
            <div className="pillar-text">
              <h4>Easy Shopee Checkout</h4>
              <p>
                Browse here, buy with confidence on Shopee — trusted, fast, and buyer-protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="reviews-section">
        <div className="reviews-header">
          <h2>
            What our customers <em>say</em>
          </h2>
          <p>Real reviews from our Shopee store ✦ verified buyers</p>
        </div>
        <div className="reviews-track">
          {[...REVIEWS, ...REVIEWS].map((review, idx) => (
            <div className="review-card" key={idx}>
              <div className="review-stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <p className="review-text">{review.text}</p>
              <div className="review-author">
                <strong>{review.author}</strong>
                {review.item}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="instagram-section">
        <div className="ig-text">
          <h3>
            Follow us on <em>Instagram</em>
          </h3>
          <p>Stay updated with new arrivals, behind-the-scenes &amp; style inspo</p>
        </div>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-instagram"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
          </svg>
          Follow on Instagram
        </a>
      </section>
    </>
  );
}
