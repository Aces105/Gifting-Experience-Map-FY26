import React from 'react';
import './GiftFinderHeader.css';

// The three shopping modes the user can switch between
const MODES = [
  { id: 'guide',  label: 'Guide Me',    description: 'We help you find it' },
  { id: 'explore', label: 'Explore',    description: 'Browse your way'     },
  { id: 'buddy',  label: 'Gift Buddy',  description: 'Ask our AI'          },
];

export default function GiftFinderHeader({ activeMode, onModeChange, savedCount }) {
  return (
    <header className="gf-header">

      {/* Left — Gift Finder identity */}
      <div className="gf-header__identity">
        <span className="gf-header__icon">🎁</span>
        <span className="gf-header__title">Gift Finder</span>
      </div>

      {/* Centre — Mode tabs */}
      <nav className="gf-header__modes" aria-label="Shopping modes">
        {MODES.map((mode) => {
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              className={`gf-header__tab ${isActive ? 'gf-header__tab--active' : ''}`}
              onClick={() => onModeChange(mode.id)}
              aria-pressed={isActive}
            >
              <span className="gf-header__tab-label">{mode.label}</span>
              {/* Pulsing dot on the buddy tab to make it feel alive */}
              {mode.id === 'buddy' && (
                <span className="gf-header__pulse" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Right — Saved gifts + reset */}
      <div className="gf-header__actions">
        <button className="gf-header__saved" aria-label={`${savedCount} saved gifts`}>
          <span className="gf-header__saved-icon">♡</span>
          <span className="gf-header__saved-label">Saved</span>
          {savedCount > 0 && (
            <span className="gf-header__badge">{savedCount}</span>
          )}
        </button>
        <button className="gf-header__reset">
          Start Over
        </button>
      </div>

    </header>
  );
}
