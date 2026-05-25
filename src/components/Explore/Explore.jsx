import React, { useState, useMemo } from 'react';
import VibePicker from './VibePicker';
import ExploreGrid from './ExploreGrid';
import SwipeCards from './SwipeCards';
import { ALL_PRODUCTS } from '../../data/products';
import './Explore.css';

export default function Explore({ onSave, onAddToBag }) {
  const [selectedVibe, setSelectedVibe] = useState(null);
  const [view, setView] = useState('grid'); // 'grid' | 'swipe'

  // When a vibe is selected, sort matching products to the front
  const sortedProducts = useMemo(() => {
    if (!selectedVibe) return ALL_PRODUCTS;
    return [...ALL_PRODUCTS].sort((a, b) => {
      const aMatch = a.vibes?.includes(selectedVibe) ? 0 : 1;
      const bMatch = b.vibes?.includes(selectedVibe) ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [selectedVibe]);

  return (
    <div className="explore">

      {/* Top bar: vibe picker + view toggle */}
      <div className="explore__top">
        <VibePicker selectedVibe={selectedVibe} onSelect={setSelectedVibe} />

        <div className="explore__view-toggle">
          <button
            className={`explore__toggle-btn ${view === 'grid' ? 'explore__toggle-btn--active' : ''}`}
            onClick={() => setView('grid')}
            aria-label="Grid view"
          >
            ▦ Browse
          </button>
          <button
            className={`explore__toggle-btn ${view === 'swipe' ? 'explore__toggle-btn--active' : ''}`}
            onClick={() => setView('swipe')}
            aria-label="Swipe view"
          >
            ↔ Swipe
          </button>
        </div>
      </div>

      {/* Content area */}
      <div className="explore__content">
        {view === 'grid' ? (
          <ExploreGrid
            products={sortedProducts}
            selectedVibe={selectedVibe}
            onSave={onSave}
            onAddToBag={onAddToBag}
          />
        ) : (
          <SwipeCards
            products={sortedProducts}
            onSave={onSave}
            onAddToBag={onAddToBag}
          />
        )}
      </div>

    </div>
  );
}
