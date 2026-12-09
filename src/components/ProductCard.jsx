import { useState } from 'react';

export default function ProductCard({ name, typeLabel, price, shopeeUrl, img, gradient }) {
  const [flipped, setFlipped] = useState(false);

  const priceDisplay = price > 0 ? `RM ${price.toFixed(2)}` : 'RM —';

  const handleShopeeClick = (e) => {
    e.stopPropagation();
    window.open(shopeeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`product-card${flipped ? ' flipped' : ''}`}
      onClick={() => setFlipped((prev) => !prev)}
    >
      <div className="product-card-inner">
        <div className="product-card-front">
          <div className="flip-hint">↻ Tap</div>
          <div className="product-img">
            <div className="product-img-bg" style={{ background: gradient }}>
              {img ? (
                <img src={img} alt={name} />
              ) : (
                <div className="product-img-placeholder">
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c9a99a"
                    strokeWidth="1"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                  Product Photo
                </div>
              )}
            </div>
            <div className="product-overlay">
              <button className="shopee-btn" onClick={handleShopeeClick}>
                Buy on Shopee
              </button>
            </div>
          </div>
          <div className="product-name">{name}</div>
          <div className="product-meta">
            <span className="product-type">{typeLabel}</span>
            <span className="product-price">{priceDisplay}</span>
          </div>
        </div>
        <div className="product-card-back">
          <div className="card-back-title">{name}</div>
          <div className="card-back-divider" />
          <div className="card-back-info">
            <div className="card-back-row">
              <div className="card-back-row-icon">✦</div>
              <div className="card-back-row-text">
                <div className="card-back-row-label">Variations</div>
                <div className="card-back-row-value">TBC</div>
              </div>
            </div>
            <div className="card-back-row">
              <div className="card-back-row-icon">⊡</div>
              <div className="card-back-row-text">
                <div className="card-back-row-label">Sizing Chart</div>
                <div className="card-back-row-value">TBC</div>
              </div>
            </div>
          </div>
          <button className="card-back-shopee" onClick={handleShopeeClick}>
            Buy on Shopee
          </button>
        </div>
      </div>
    </div>
  );
}
