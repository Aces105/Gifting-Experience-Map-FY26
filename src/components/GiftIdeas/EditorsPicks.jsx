import React, { useState } from 'react';
import './EditorsPicks.css';

const PICKS = [
  {
    id: 4,
    name: 'Illustrated Star Map',
    price: 89,
    image: 'https://placehold.co/600x500/173F5F/3CAEA3?text=Star+Map',
    editorNote: "There's nothing quite like marking a meaningful date in the stars. We've gifted this more times than we can count — it never fails to make someone cry (the good kind).",
    editorName: 'Sarah, Gift Curator',
    tag: 'Most loved',
    tagColor: 'var(--color-coral)',
  },
  {
    id: 8,
    name: 'Luxury Candle Collection',
    price: 75,
    image: 'https://placehold.co/600x500/1a1a1a/F6D55C?text=Candles',
    editorNote: "The scent throw on these is exceptional. We always say: if in doubt, a great candle is never wrong. This set elevates that idea into something genuinely special.",
    editorName: 'Marcus, Head of Curation',
    tag: "Editor's choice",
    tagColor: 'var(--color-teal)',
  },
  {
    id: 10,
    name: 'Smart Photo Frame',
    price: 160,
    image: 'https://placehold.co/600x500/20639B/ffffff?text=Photo+Frame',
    editorNote: "Load it with photos before you gift it. The look on their face when it starts cycling through memories is genuinely priceless. Our best-rated gift three years running.",
    editorName: 'Priya, Senior Buyer',
    tag: 'Top rated',
    tagColor: 'var(--color-yellow)',
  },
];

export default function EditorsPicks({ onAddToBag, onSave }) {
  const [added, setAdded] = useState({});
  const [saved, setSaved] = useState({});

  function handleAdd(id) {
    setAdded((prev) => ({ ...prev, [id]: true }));
    onAddToBag?.(id);
    setTimeout(() => setAdded((prev) => ({ ...prev, [id]: false })), 2000);
  }

  function handleSave(id) {
    const isSaved = !saved[id];
    setSaved((prev) => ({ ...prev, [id]: isSaved }));
    onSave?.(id, isSaved);
  }

  return (
    <section className="editors-picks">
      <div className="editors-picks__inner">

        <div className="editors-picks__header">
          <p className="editors-picks__eyebrow">Handpicked for you</p>
          <h2 className="editors-picks__title">Editor's Picks</h2>
          <p className="editors-picks__sub">
            Our gift experts share the ones they'd give someone they really love.
          </p>
        </div>

        <div className="editors-picks__grid">
          {PICKS.map((pick) => (
            <article key={pick.id} className="editors-picks__card">

              <div className="editors-picks__image-wrap">
                <img src={pick.image} alt={pick.name} className="editors-picks__image" />
                <span
                  className="editors-picks__tag"
                  style={{ background: pick.tagColor }}
                >
                  {pick.tag}
                </span>
                <button
                  className={`editors-picks__save ${saved[pick.id] ? 'editors-picks__save--saved' : ''}`}
                  onClick={() => handleSave(pick.id)}
                  aria-label={saved[pick.id] ? 'Saved' : 'Save'}
                >
                  {saved[pick.id] ? '♥' : '♡'}
                </button>
              </div>

              <div className="editors-picks__body">
                <h3 className="editors-picks__name">{pick.name}</h3>
                <p className="editors-picks__price">${pick.price}</p>

                <blockquote className="editors-picks__quote">
                  "{pick.editorNote}"
                </blockquote>
                <cite className="editors-picks__editor">— {pick.editorName}</cite>

                <button
                  className={`editors-picks__cta ${added[pick.id] ? 'editors-picks__cta--added' : ''}`}
                  onClick={() => handleAdd(pick.id)}
                >
                  {added[pick.id] ? '✓ Added to Bag' : 'Add to Bag'}
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
