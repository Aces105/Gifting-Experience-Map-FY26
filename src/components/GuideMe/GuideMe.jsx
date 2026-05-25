import React, { useState, useMemo } from 'react';
import FilterPanel from './FilterPanel';
import ResultsPanel from './ResultsPanel';
import { ALL_PRODUCTS } from '../../data/products';
import './GuideMe.css';

// ── Filter logic ──────────────────────────────────────────────────────────────

function filterProducts(products, filters) {
  return products.filter((p) => {
    if (filters.occasion  && !p.occasions.includes(filters.occasion))   return false;
    if (filters.recipient && !p.recipients.includes(filters.recipient)) return false;
    if (filters.budget    && p.priceBucket !== filters.budget)          return false;
    if (filters.interests.length > 0) {
      const hasMatch = filters.interests.some((i) => p.interests.includes(i));
      if (!hasMatch) return false;
    }
    return true;
  });
}

// ── Component ─────────────────────────────────────────────────────────────────

const EMPTY_FILTERS = {
  occasion:  null,
  recipient: null,
  interests: [],
  budget:    null,
};

export default function GuideMe({ savedItems, onSave, onAddToBag }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const visibleProducts = useMemo(
    () => filterProducts(ALL_PRODUCTS, filters),
    [filters]
  );

  return (
    <div className="guide-me">
      <FilterPanel filters={filters} onChange={setFilters} />
      <ResultsPanel
        products={visibleProducts}
        filters={filters}
        onSave={onSave}
        onAddToBag={onAddToBag}
      />
    </div>
  );
}
