import React, { useState, useMemo } from 'react';
import ProductCard from '../shared/ProductCard';
import './ExploreGrid.css';

const PRICE_MAX = 200;

export default function ExploreGrid({ products, selectedVibe, onSave, onAddToBag }) {
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);

  // Filter by vibe and price, then sort: vibe-matched products rise to the top
  const displayed = useMemo(() => {
    return products
      .filter((p) => p.price <= maxPrice)
      .sort((a, b) => {
        if (!selectedVibe) return 0;
        const aMatch = a.vibes?.includes(selectedVibe) ? 0 : 1;
        const bMatch = b.vibes?.includes(selectedVibe) ? 0 : 1;
        return aMatch - bMatch;
      });
  }, [products, selectedVibe, maxPrice]);

  // Percentage for the slider fill
  const sliderFill = ((maxPrice - 10) / (PRICE_MAX - 10)) * 100;

  return (
    <div className="explore-grid-wrap">

      {/* Price bar */}
      <div className="explore-grid__price-bar">
        <span className="explore-grid__price-label">Budget</span>
        <div className="explore-grid__slider-wrap">
          <div
            className="explore-grid__slider-fill"
            style={{ width: `${sliderFill}%` }}
          />
          <input
            type="range"
            className="explore-grid__slider"
            min={10}
            max={PRICE_MAX}
            step={5}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label="Maximum price"
          />
        </div>
        <span className="explore-grid__price-value">
          {maxPrice === PRICE_MAX ? 'Any price' : `Up to $${maxPrice}`}
        </span>
      </div>

      {/* Results count */}
      <div className="explore-grid__meta">
        <p className="explore-grid__count">
          {displayed.length} gift{displayed.length !== 1 ? 's' : ''}
          {selectedVibe ? ` · sorted by "${selectedVibe}" vibe` : ''}
        </p>
      </div>

      {/* Product grid */}
      {displayed.length > 0 ? (
        <div className="explore-grid__grid" key={selectedVibe}>
          {displayed.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSave={onSave}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      ) : (
        <div className="explore-grid__empty">
          <span>🎁</span>
          <p>No gifts in that price range.</p>
          <p>Try moving the slider up a little.</p>
        </div>
      )}

    </div>
  );
}
