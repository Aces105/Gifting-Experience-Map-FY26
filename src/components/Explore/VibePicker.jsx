import React from 'react';
import './VibePicker.css';

export const VIBES = [
  { id: 'cosy',        label: 'Cosy',        emoji: '🕯️' },
  { id: 'bold',        label: 'Bold',        emoji: '🔥' },
  { id: 'playful',     label: 'Playful',     emoji: '🎈' },
  { id: 'luxurious',   label: 'Luxurious',   emoji: '✨' },
  { id: 'practical',   label: 'Practical',   emoji: '🛠️' },
  { id: 'adventurous', label: 'Adventurous', emoji: '🏔️' },
  { id: 'romantic',    label: 'Romantic',    emoji: '💫' },
  { id: 'quirky',      label: 'Quirky',      emoji: '🌀' },
  { id: 'timeless',    label: 'Timeless',    emoji: '🌿' },
  { id: 'tech-savvy',  label: 'Tech-savvy',  emoji: '🤖' },
];

export default function VibePicker({ selectedVibe, onSelect }) {
  return (
    <div className="vibe-picker">
      <p className="vibe-picker__label">What's the vibe?</p>
      <div className="vibe-picker__track">
        {VIBES.map((vibe) => {
          const isActive = selectedVibe === vibe.id;
          return (
            <button
              key={vibe.id}
              className={`vibe-picker__tile ${isActive ? 'vibe-picker__tile--active' : ''}`}
              onClick={() => onSelect(isActive ? null : vibe.id)}
              aria-pressed={isActive}
            >
              <span className="vibe-picker__emoji">{vibe.emoji}</span>
              <span className="vibe-picker__name">{vibe.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
