import React, { useRef } from 'react';
import ProductCard from '../shared/ProductCard';
import './GiftCollection.css';

export default function GiftCollection({ title, subtitle, emoji, products, onSave, onAddToBag }) {
  const trackRef = useRef(null);

  function scrollLeft() {
    trackRef.current?.scrollBy({ left: -480, behavior: 'smooth' });
  }

  function scrollRight() {
    trackRef.current?.scrollBy({ left: 480, behavior: 'smooth' });
  }

  if (!products || products.length === 0) return null;

  return (
    <div className="gift-collection">

      <div className="gift-collection__header">
        <div className="gift-collection__heading">
          {emoji && <span className="gift-collection__emoji">{emoji}</span>}
          <div>
            <h3 className="gift-collection__title">{title}</h3>
            {subtitle && <p className="gift-collection__subtitle">{subtitle}</p>}
          </div>
        </div>
        <div className="gift-collection__arrows">
          <button
            className="gift-collection__arrow"
            onClick={scrollLeft}
            aria-label="Scroll left"
          >
            ←
          </button>
          <button
            className="gift-collection__arrow"
            onClick={scrollRight}
            aria-label="Scroll right"
          >
            →
          </button>
        </div>
      </div>

      <div className="gift-collection__track" ref={trackRef}>
        {products.map((product) => (
          <div className="gift-collection__item" key={product.id}>
            <ProductCard
              product={product}
              onSave={onSave}
              onAddToBag={onAddToBag}
            />
          </div>
        ))}
      </div>

    </div>
  );
}
