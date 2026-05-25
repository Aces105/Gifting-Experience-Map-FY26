import React from 'react';
import ProductCard from '../shared/ProductCard';
import './ResultsPanel.css';

export default function ResultsPanel({ products, filters, onSave, onAddToBag }) {
  const hasFilters =
    filters.occasion ||
    filters.recipient ||
    filters.interests.length > 0 ||
    filters.budget;

  // Build a human-readable summary of active filters
  function buildSummary() {
    const parts = [];
    if (filters.recipient) parts.push(`for ${filters.recipient}`);
    if (filters.occasion)  parts.push(filters.occasion.replace(/-/g, ' '));
    if (filters.budget)    parts.push(filters.budget.replace(/-/g, ' '));
    if (parts.length === 0) return null;
    return `Showing ${products.length} gift${products.length !== 1 ? 's' : ''} ${parts.join(', ')}`;
  }

  const summary = buildSummary();

  return (
    <section className="results-panel">

      {/* Summary bar */}
      <div className="results-panel__bar">
        {summary ? (
          <p className="results-panel__summary">{summary}</p>
        ) : (
          <p className="results-panel__summary results-panel__summary--hint">
            Start picking on the left and we'll find the perfect gift
          </p>
        )}
        <span className="results-panel__count">
          {products.length} gifts
        </span>
      </div>

      {/* Gift grid */}
      {products.length > 0 ? (
        <div className="results-panel__grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSave={onSave}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      ) : (
        <div className="results-panel__empty">
          <span className="results-panel__empty-icon">🎁</span>
          <p>No gifts match those filters yet.</p>
          <p className="results-panel__empty-hint">Try adjusting your selections.</p>
        </div>
      )}

    </section>
  );
}
