import React from 'react';
import './GiftBuddySuggestions.css';

// Quick-tap example prompts shown before the shopper types anything.
// Tapping one sends it as if they typed it themselves.

export default function GiftBuddySuggestions({ suggestions, onSelect }) {
  return (
    <div className="buddy-suggestions">
      <p className="buddy-suggestions__label">Try asking:</p>
      <div className="buddy-suggestions__chips">
        {suggestions.map((s) => (
          <button
            key={s}
            className="buddy-suggestions__chip"
            onClick={() => onSelect(s)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
