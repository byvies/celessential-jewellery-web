import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { CATEGORY_LABELS, FILTER_CATEGORIES, GRADIENTS, products } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Products() {
  usePageMeta(
    'Shop Jewellery — Bracelets, Keychains, Earrings & More | Celessential Jewellery Malaysia',
    "Browse Celessential's full jewellery collection — beaded bracelets, aesthetic keychains, earrings, necklaces, pins & sets. All under RM 40. Shop on Shopee Malaysia."
  );

  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProducts =
    activeFilter === 'all' ? products : products.filter((p) => p.type === activeFilter);

  const getCount = (categoryId) =>
    categoryId === 'all'
      ? products.length
      : products.filter((p) => p.type === categoryId).length;

  return (
    <>
      <div className="products-hero">
        <h1>
          Our <em>Collection</em>
        </h1>
        <p>Every piece tells a story · Under RM 40</p>
      </div>

      <div className="filter-bar">
        {FILTER_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`filter-btn${activeFilter === cat.id ? ' active' : ''}`}
            onClick={() => setActiveFilter(cat.id)}
          >
            {cat.label} ({getCount(cat.id)})
          </button>
        ))}
      </div>

      <div className="products-grid" id="productsGrid">
        {filteredProducts.map((p, i) => (
          <ProductCard
            key={`${activeFilter}-${p.shopeeUrl}`}
            name={p.name}
            typeLabel={CATEGORY_LABELS[p.type] || p.type}
            price={p.price}
            shopeeUrl={p.shopeeUrl}
            img={p.img}
            gradient={GRADIENTS[i % GRADIENTS.length]}
          />
        ))}
      </div>
    </>
  );
}
