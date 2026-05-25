import React, { useState, useMemo } from 'react';
import GiftIdeasHero from './GiftIdeasHero';
import OccasionsStrip from './OccasionsStrip';
import FeelingsBoard, { FEELINGS } from './FeelingsBoard';
import GiftCollection from './GiftCollection';
import EditorsPicks from './EditorsPicks';
import BudgetNav from './BudgetNav';
import { ALL_PRODUCTS } from '../../data/products';
import './GiftIdeas.css';

// ── Collections data ──────────────────────────────────────────────────────────

// Curated collections — each one tells a story, not just a filter
const COLLECTIONS = [
  {
    id: 'under-50',
    emoji: '💛',
    title: 'Gifts under $50 that feel expensive',
    subtitle: 'They never need to know what you spent',
    filter: (p) => p.price <= 50,
  },
  {
    id: 'for-her',
    emoji: '🌸',
    title: 'For someone who deserves everything',
    subtitle: 'Gifts she will actually love',
    filter: (p) => p.recipients.includes('her'),
  },
  {
    id: 'for-him',
    emoji: '⚡',
    title: 'For the man who says he wants nothing',
    subtitle: 'We disagree',
    filter: (p) => p.recipients.includes('him'),
  },
  {
    id: 'wellness',
    emoji: '🧘',
    title: 'The wellness edit',
    subtitle: 'Gifts that say "I want you to rest"',
    filter: (p) => p.interests.includes('wellness') || p.interests.includes('home'),
  },
  {
    id: 'adventurous',
    emoji: '🏕️',
    title: 'For the ones who are always on the go',
    subtitle: 'Gifts for adventure lovers',
    filter: (p) => p.interests.includes('outdoors') || p.interests.includes('travel') || p.interests.includes('sports'),
  },
  {
    id: 'last-minute',
    emoji: '⏰',
    title: 'Last minute — but make it special',
    subtitle: 'Great gifts that ship fast',
    filter: (p) => p.price <= 75,
  },
];

export default function GiftIdeas({ onOpenFinder }) {
  const [selectedFeeling, setSelectedFeeling] = useState(null);
  const [selectedBudget,  setSelectedBudget]  = useState(null);
  const [savedItems,      setSavedItems]      = useState([]);
  const [bagItems,        setBagItems]        = useState([]);

  function handleSave(id, isSaving) {
    setSavedItems((prev) =>
      isSaving ? [...prev, id] : prev.filter((i) => i !== id)
    );
  }

  function handleAddToBag(id) {
    setBagItems((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  // When a feeling is selected, filter collections to show matching products first
  const activeVibes = useMemo(() => {
    if (!selectedFeeling) return null;
    const feeling = FEELINGS.find((f) => f.id === selectedFeeling);
    return feeling?.vibes || null;
  }, [selectedFeeling]);

  // Filter collections by feeling and/or budget
  function getCollectionProducts(collectionFilter) {
    let products = ALL_PRODUCTS.filter(collectionFilter);
    if (selectedBudget) {
      products = products.filter((p) => p.priceBucket === selectedBudget);
    }
    if (activeVibes) {
      // Sort — vibe matches rise to the top
      products = [...products].sort((a, b) => {
        const aMatch = activeVibes.some((v) => a.vibes?.includes(v)) ? 0 : 1;
        const bMatch = activeVibes.some((v) => b.vibes?.includes(v)) ? 0 : 1;
        return aMatch - bMatch;
      });
    }
    return products;
  }

  return (
    <div className="gift-ideas">

      {/* 1. Hero */}
      <GiftIdeasHero onOpenFinder={onOpenFinder} />

      {/* 2. Occasions */}
      <OccasionsStrip />

      {/* 3. Feelings Board — the emotional centrepiece */}
      <FeelingsBoard
        selectedFeeling={selectedFeeling}
        onSelect={setSelectedFeeling}
      />

      {/* 4. Curated collections — update based on feeling/budget */}
      <section className="gift-ideas__collections">
        <div className="gift-ideas__collections-inner">

          {selectedFeeling && (
            <div className="gift-ideas__collections-context">
              <span className="gift-ideas__collections-context-label">
                Gifts curated for a feeling of
                <strong> {selectedFeeling}</strong>
              </span>
            </div>
          )}

          {COLLECTIONS.map((collection) => {
            const products = getCollectionProducts(collection.filter);
            if (products.length === 0) return null;
            return (
              <GiftCollection
                key={collection.id}
                emoji={collection.emoji}
                title={collection.title}
                subtitle={collection.subtitle}
                products={products}
                onSave={handleSave}
                onAddToBag={handleAddToBag}
              />
            );
          })}

        </div>
      </section>

      {/* 5. Editor's Picks */}
      <EditorsPicks onSave={handleSave} onAddToBag={handleAddToBag} />

      {/* 6. Budget navigator */}
      <BudgetNav selectedBudget={selectedBudget} onSelect={setSelectedBudget} />

      {/* 7. Final CTA — the safety net */}
      <section className="gift-ideas__final-cta">
        <div className="gift-ideas__final-cta-inner">
          <span className="gift-ideas__final-cta-emoji">🎁</span>
          <h2 className="gift-ideas__final-cta-title">
            Still not sure? Let us guide you.
          </h2>
          <p className="gift-ideas__final-cta-sub">
            Answer a few quick questions and we'll find the perfect gift —
            for anyone, any occasion, any budget.
          </p>
          <button
            className="gift-ideas__final-cta-btn"
            onClick={onOpenFinder}
          >
            Open Gift Finder →
          </button>
        </div>
      </section>

    </div>
  );
}
