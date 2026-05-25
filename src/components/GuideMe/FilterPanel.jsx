import React from 'react';
import './FilterPanel.css';

// ── Data ──────────────────────────────────────────────────────────────────────

const OCCASIONS_SEASONAL = [
  { id: 'mothers-day',   label: "Mother's Day",  emoji: '🌸' },
  { id: 'easter',        label: 'Easter',         emoji: '🐣' },
  { id: 'christmas',     label: 'Christmas',      emoji: '🎄' },
  { id: 'valentines',    label: "Valentine's",    emoji: '💝' },
  { id: 'fathers-day',   label: "Father's Day",   emoji: '👔' },
  { id: 'halloween',     label: 'Halloween',      emoji: '🎃' },
];

const OCCASIONS_PERSONAL = [
  { id: 'birthday',      label: 'Birthday',       emoji: '🎂' },
  { id: 'anniversary',   label: 'Anniversary',    emoji: '💍' },
  { id: 'new-baby',      label: 'New Baby',       emoji: '🍼' },
  { id: 'graduation',    label: 'Graduation',     emoji: '🎓' },
  { id: 'just-because',  label: 'Just Because',   emoji: '✨' },
  { id: 'new-home',      label: 'New Home',       emoji: '🏡' },
];

const RECIPIENTS = [
  { id: 'her',   label: 'Her'  },
  { id: 'him',   label: 'Him'  },
  { id: 'them',  label: 'Them' },
  { id: 'kids',  label: 'Kids' },
];

const INTERESTS = [
  { id: 'cooking',    label: 'Cooking & Food',       emoji: '🍳' },
  { id: 'outdoors',   label: 'Outdoors',             emoji: '🏕️' },
  { id: 'home',       label: 'Home & Living',        emoji: '🕯️' },
  { id: 'fashion',    label: 'Fashion & Style',      emoji: '👗' },
  { id: 'wellness',   label: 'Wellness',             emoji: '🧘' },
  { id: 'tech',       label: 'Tech & Gadgets',       emoji: '🎧' },
  { id: 'arts',       label: 'Arts & Creativity',    emoji: '🎨' },
  { id: 'sports',     label: 'Sports & Fitness',     emoji: '🏃' },
  { id: 'travel',     label: 'Travel',               emoji: '✈️' },
  { id: 'family',     label: 'Kids & Family',        emoji: '🧸' },
  { id: 'music',      label: 'Music & Film',         emoji: '🎵' },
  { id: 'pets',       label: 'Pets',                 emoji: '🐾' },
];

const BUDGETS = [
  { id: 'under-25',   label: 'Under $25'   },
  { id: '25-75',      label: '$25 – $75'   },
  { id: '75-150',     label: '$75 – $150'  },
  { id: '150-plus',   label: '$150+'       },
];

const MAX_INTERESTS = 3;

// ── Component ─────────────────────────────────────────────────────────────────

export default function FilterPanel({ filters, onChange }) {
  const { occasion, recipient, interests, budget } = filters;

  function selectOccasion(id) {
    onChange({ ...filters, occasion: occasion === id ? null : id });
  }

  function selectRecipient(id) {
    onChange({ ...filters, recipient: recipient === id ? null : id });
  }

  function toggleInterest(id) {
    const alreadySelected = interests.includes(id);
    if (alreadySelected) {
      onChange({ ...filters, interests: interests.filter((i) => i !== id) });
    } else if (interests.length < MAX_INTERESTS) {
      onChange({ ...filters, interests: [...interests, id] });
    }
  }

  function selectBudget(id) {
    onChange({ ...filters, budget: budget === id ? null : id });
  }

  const interestsAtMax = interests.length >= MAX_INTERESTS;

  return (
    <aside className="filter-panel">

      {/* ── Section 1: Occasion ── */}
      <section className="filter-panel__section">
        <h2 className="filter-panel__heading">What's the occasion?</h2>

        <p className="filter-panel__sub">Seasonal</p>
        <div className="filter-panel__occasion-grid">
          {OCCASIONS_SEASONAL.map((o) => (
            <button
              key={o.id}
              className={`filter-panel__occasion-card ${occasion === o.id ? 'filter-panel__occasion-card--active' : ''}`}
              onClick={() => selectOccasion(o.id)}
            >
              <span className="filter-panel__occasion-emoji">{o.emoji}</span>
              <span className="filter-panel__occasion-label">{o.label}</span>
            </button>
          ))}
        </div>

        <p className="filter-panel__sub">Personal</p>
        <div className="filter-panel__occasion-grid">
          {OCCASIONS_PERSONAL.map((o) => (
            <button
              key={o.id}
              className={`filter-panel__occasion-card ${occasion === o.id ? 'filter-panel__occasion-card--active' : ''}`}
              onClick={() => selectOccasion(o.id)}
            >
              <span className="filter-panel__occasion-emoji">{o.emoji}</span>
              <span className="filter-panel__occasion-label">{o.label}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="filter-panel__divider" />

      {/* ── Section 2: Who's it for ── */}
      <section className="filter-panel__section">
        <h2 className="filter-panel__heading">Who's it for?</h2>
        <div className="filter-panel__pill-row">
          {RECIPIENTS.map((r) => (
            <button
              key={r.id}
              className={`filter-panel__pill ${recipient === r.id ? 'filter-panel__pill--active' : ''}`}
              onClick={() => selectRecipient(r.id)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </section>

      <div className="filter-panel__divider" />

      {/* ── Section 3: Interests ── */}
      <section className="filter-panel__section">
        <h2 className="filter-panel__heading">
          What are they into?
          <span className="filter-panel__heading-hint">Pick up to 3</span>
        </h2>
        <div className="filter-panel__interests-grid">
          {INTERESTS.map((interest) => {
            const isSelected = interests.includes(interest.id);
            const isDimmed   = interestsAtMax && !isSelected;
            return (
              <button
                key={interest.id}
                className={`
                  filter-panel__interest-tile
                  ${isSelected ? 'filter-panel__interest-tile--selected' : ''}
                  ${isDimmed   ? 'filter-panel__interest-tile--dimmed'   : ''}
                `}
                onClick={() => toggleInterest(interest.id)}
                disabled={isDimmed}
                aria-pressed={isSelected}
              >
                <span className="filter-panel__interest-emoji">{interest.emoji}</span>
                <span className="filter-panel__interest-label">{interest.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="filter-panel__divider" />

      {/* ── Section 4: Budget ── */}
      <section className="filter-panel__section">
        <h2 className="filter-panel__heading">What's your budget?</h2>
        <div className="filter-panel__pill-row filter-panel__pill-row--wrap">
          {BUDGETS.map((b) => (
            <button
              key={b.id}
              className={`filter-panel__pill filter-panel__pill--budget ${budget === b.id ? 'filter-panel__pill--budget-active' : ''}`}
              onClick={() => selectBudget(b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>
      </section>

    </aside>
  );
}
