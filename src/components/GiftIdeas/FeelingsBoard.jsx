import React, { useState } from 'react';
import './FeelingsBoard.css';

export const FEELINGS = [
  {
    id: 'loved',
    label: 'Loved',
    emoji: '💝',
    desc: 'Warm, heartfelt gifts that say "I was thinking of you"',
    color: 'var(--color-coral)',
    vibes: ['romantic', 'timeless'],
  },
  {
    id: 'surprised',
    label: 'Surprised',
    emoji: '🤩',
    desc: 'Unexpected, delightful picks they would never buy themselves',
    color: 'var(--color-yellow)',
    vibes: ['quirky', 'bold'],
  },
  {
    id: 'pampered',
    label: 'Pampered',
    emoji: '🛁',
    desc: 'Indulgent, luxurious treats worth every penny',
    color: 'var(--color-teal)',
    vibes: ['luxurious', 'cosy'],
  },
  {
    id: 'energised',
    label: 'Energised',
    emoji: '⚡',
    desc: 'Gifts that inspire action, adventure and new experiences',
    color: 'var(--color-blue)',
    vibes: ['adventurous', 'bold'],
  },
  {
    id: 'cosy',
    label: 'Cosy',
    emoji: '🍵',
    desc: 'Snuggly, comforting gifts perfect for staying in',
    color: 'var(--color-navy)',
    vibes: ['cosy', 'practical'],
  },
  {
    id: 'inspired',
    label: 'Inspired',
    emoji: '💡',
    desc: 'Creative gifts that spark imagination and new ideas',
    color: '#8B5CF6',
    vibes: ['quirky', 'tech-savvy'],
  },
];

export default function FeelingsBoard({ selectedFeeling, onSelect }) {
  return (
    <section className="feelings-board" id="feelings">
      <div className="feelings-board__inner">

        <div className="feelings-board__header">
          <p className="feelings-board__eyebrow">The feeling is everything</p>
          <h2 className="feelings-board__title">
            How do you want them to feel?
          </h2>
          <p className="feelings-board__sub">
            Pick a feeling and we'll show you gifts that deliver exactly that moment.
          </p>
        </div>

        <div className="feelings-board__grid">
          {FEELINGS.map((feeling) => {
            const isActive = selectedFeeling === feeling.id;
            return (
              <button
                key={feeling.id}
                className={`feelings-board__tile ${isActive ? 'feelings-board__tile--active' : ''}`}
                style={{ '--feeling-color': feeling.color }}
                onClick={() => onSelect(isActive ? null : feeling.id)}
                aria-pressed={isActive}
              >
                <span className="feelings-board__tile-emoji">{feeling.emoji}</span>
                <strong className="feelings-board__tile-label">{feeling.label}</strong>
                <p className="feelings-board__tile-desc">{feeling.desc}</p>
                {isActive && (
                  <span className="feelings-board__tile-check">✓</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active feeling indicator */}
        {selectedFeeling && (
          <div className="feelings-board__active-hint">
            <span>
              Showing gifts that make them feel <strong>{selectedFeeling}</strong> — scroll down to explore
            </span>
            <button
              className="feelings-board__clear"
              onClick={() => onSelect(null)}
            >
              Clear ✕
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
