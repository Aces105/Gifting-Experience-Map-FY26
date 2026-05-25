import React, { useState } from 'react';
import GiftFinderHeader from './GiftFinderHeader';
import GuideMe from '../GuideMe/GuideMe';
import Explore from '../Explore/Explore';
import GiftBuddy from '../GiftBuddy/GiftBuddy';
import '../../tokens.css';
import './GiftFinder.css';

export default function GiftFinder() {
  const [activeMode, setActiveMode]   = useState('guide');
  const [savedItems, setSavedItems]   = useState([]);
  const [bagItems,   setBagItems]     = useState([]);

  function handleSave(productId, isSaving) {
    setSavedItems((prev) =>
      isSaving ? [...prev, productId] : prev.filter((id) => id !== productId)
    );
  }

  function handleAddToBag(productId) {
    setBagItems((prev) =>
      prev.includes(productId) ? prev : [...prev, productId]
    );
  }

  function handleReset() {
    // Switching back to guide mode resets state inside GuideMe automatically
    setActiveMode('guide');
  }

  return (
    <div className="gift-finder">
      <GiftFinderHeader
        activeMode={activeMode}
        onModeChange={setActiveMode}
        savedCount={savedItems.length}
        onReset={handleReset}
      />

      <main className="gift-finder__content">
        {activeMode === 'guide'   && (
          <GuideMe
            savedItems={savedItems}
            onSave={handleSave}
            onAddToBag={handleAddToBag}
          />
        )}
        {activeMode === 'explore' && (
          <Explore onSave={handleSave} onAddToBag={handleAddToBag} />
        )}
        {activeMode === 'buddy'   && (
          <GiftBuddy onSave={handleSave} onAddToBag={handleAddToBag} />
        )}
      </main>
    </div>
  );
}
