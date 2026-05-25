import React from 'react';
import './OccasionsStrip.css';

// Ordered by upcoming relevance — April 2026 (Mother's Day, Easter first)
const OCCASIONS = [
  { id: 'mothers-day',  label: "Mother's Day",  emoji: '🌸', tag: 'Coming up',  color: '#3CAEA3' },
  { id: 'easter',       label: 'Easter',         emoji: '🐣', tag: 'Coming up',  color: '#F6D55C' },
  { id: 'birthday',     label: 'Birthdays',      emoji: '🎂', tag: 'Any time',   color: '#ED553B' },
  { id: 'anniversary',  label: 'Anniversaries',  emoji: '💍', tag: 'Any time',   color: '#20639B' },
  { id: 'graduation',   label: 'Graduation',     emoji: '🎓', tag: 'Coming up',  color: '#3CAEA3' },
  { id: 'new-baby',     label: 'New Baby',       emoji: '🍼', tag: 'Any time',   color: '#F6D55C' },
  { id: 'new-home',     label: 'New Home',       emoji: '🏡', tag: 'Any time',   color: '#ED553B' },
  { id: 'just-because', label: 'Just Because',   emoji: '✨', tag: 'Any time',   color: '#20639B' },
  { id: 'valentines',   label: "Valentine's",    emoji: '💝', tag: 'Any time',   color: '#ED553B' },
  { id: 'christmas',    label: 'Christmas',      emoji: '🎄', tag: 'Dec',        color: '#3CAEA3' },
];

export default function OccasionsStrip() {
  return (
    <section className="occasions-strip" id="occasions">
      <div className="occasions-strip__inner">

        <div className="occasions-strip__header">
          <h2 className="occasions-strip__title">Shop by Occasion</h2>
          <p className="occasions-strip__sub">The right gift for every moment</p>
        </div>

        <div className="occasions-strip__track">
          {OCCASIONS.map((o) => (
            <button
              key={o.id}
              className="occasions-strip__card"
              style={{ '--occasion-color': o.color }}
            >
              {o.tag === 'Coming up' && (
                <span className="occasions-strip__tag">Coming up</span>
              )}
              <span className="occasions-strip__emoji">{o.emoji}</span>
              <span className="occasions-strip__label">{o.label}</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
