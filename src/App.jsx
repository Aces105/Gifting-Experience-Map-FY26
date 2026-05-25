import React, { useState } from 'react';
import GiftIdeas from './components/GiftIdeas/GiftIdeas';
import GiftFinder from './components/GiftFinder/GiftFinder';
import './App.css';

export default function App() {
  const [page, setPage] = useState('ideas'); // 'ideas' | 'finder'

  return (
    <div className="app">
      {/* Simple top nav to switch between pages */}
      <nav className="app-nav">
        <span className="app-nav__brand">🛍️ ShopCo</span>
        <div className="app-nav__links">
          <button
            className={`app-nav__link ${page === 'ideas' ? 'app-nav__link--active' : ''}`}
            onClick={() => setPage('ideas')}
          >
            Gift Ideas
          </button>
          <button
            className={`app-nav__link ${page === 'finder' ? 'app-nav__link--active' : ''}`}
            onClick={() => setPage('finder')}
          >
            Gift Finder
          </button>
        </div>
      </nav>

      {page === 'ideas'  && <GiftIdeas  onOpenFinder={() => setPage('finder')} />}
      {page === 'finder' && <GiftFinder onBack={() => setPage('ideas')} />}
    </div>
  );
}
