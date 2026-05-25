import React from 'react';
import './GiftIdeasHero.css';

const ENTRY_PATHS = [
  {
    id: 'occasions',
    emoji: '🗓️',
    title: 'Shop by Occasion',
    desc: "Mother's Day, birthdays, anniversaries and more",
    color: 'var(--color-teal)',
    anchor: '#occasions',
  },
  {
    id: 'feeling',
    emoji: '✨',
    title: 'Shop by Feeling',
    desc: 'Choose how you want them to feel when they unwrap it',
    color: 'var(--color-yellow)',
    anchor: '#feelings',
  },
  {
    id: 'budget',
    emoji: '💛',
    title: 'Shop by Budget',
    desc: 'Thoughtful gifts at every price point',
    color: 'var(--color-coral)',
    anchor: '#budget',
  },
];

export default function GiftIdeasHero({ onOpenFinder }) {
  return (
    <section className="gi-hero">

      {/* Background gradient layer */}
      <div className="gi-hero__bg" aria-hidden="true" />

      <div className="gi-hero__inner">

        {/* Headline */}
        <div className="gi-hero__text">
          <p className="gi-hero__eyebrow">Gift Ideas</p>
          <h1 className="gi-hero__headline">
            Find the gift<br />
            <span className="gi-hero__headline-accent">that says everything</span>
          </h1>
          <p className="gi-hero__sub">
            Thoughtfully curated gifts for every person, every occasion, every budget.
          </p>
        </div>

        {/* Three entry paths */}
        <div className="gi-hero__paths">
          {ENTRY_PATHS.map((path) => (
            <a
              key={path.id}
              href={path.anchor}
              className="gi-hero__path"
              style={{ '--path-color': path.color }}
            >
              <span className="gi-hero__path-emoji">{path.emoji}</span>
              <div className="gi-hero__path-text">
                <strong className="gi-hero__path-title">{path.title}</strong>
                <span className="gi-hero__path-desc">{path.desc}</span>
              </div>
              <span className="gi-hero__path-arrow">→</span>
            </a>
          ))}

          {/* Gift Finder CTA */}
          <button className="gi-hero__finder-cta" onClick={onOpenFinder}>
            🎁 Not sure where to start? Try the Gift Finder
          </button>
        </div>

      </div>
    </section>
  );
}
