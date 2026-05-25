import React from 'react';
import './BudgetNav.css';

const BUCKETS = [
  {
    id: 'under-25',
    range: 'Under $25',
    headline: 'Little gestures, big impact',
    desc: 'Proof that thoughtfulness beats price every time.',
    emoji: '🌟',
    color: 'var(--color-teal)',
  },
  {
    id: '25-75',
    range: '$25 – $75',
    headline: 'The sweet spot',
    desc: 'The most popular range for a reason — real quality, real value.',
    emoji: '🎯',
    color: 'var(--color-blue)',
  },
  {
    id: '75-150',
    range: '$75 – $150',
    headline: 'Something to remember',
    desc: 'Gifts they will still talk about months later.',
    emoji: '💎',
    color: 'var(--color-yellow)',
  },
  {
    id: '150-plus',
    range: '$150+',
    headline: 'Go all out',
    desc: 'When only the best will do. No regrets.',
    emoji: '✨',
    color: 'var(--color-coral)',
  },
];

export default function BudgetNav({ selectedBudget, onSelect }) {
  return (
    <section className="budget-nav" id="budget">
      <div className="budget-nav__inner">

        <div className="budget-nav__header">
          <p className="budget-nav__eyebrow">Gifts at every price</p>
          <h2 className="budget-nav__title">What's your budget?</h2>
          <p className="budget-nav__sub">
            Great gifts exist at every price point. Pick yours.
          </p>
        </div>

        <div className="budget-nav__grid">
          {BUCKETS.map((b) => {
            const isActive = selectedBudget === b.id;
            return (
              <button
                key={b.id}
                className={`budget-nav__card ${isActive ? 'budget-nav__card--active' : ''}`}
                style={{ '--bucket-color': b.color }}
                onClick={() => onSelect(isActive ? null : b.id)}
                aria-pressed={isActive}
              >
                <span className="budget-nav__emoji">{b.emoji}</span>
                <span className="budget-nav__range">{b.range}</span>
                <strong className="budget-nav__headline">{b.headline}</strong>
                <p className="budget-nav__desc">{b.desc}</p>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
