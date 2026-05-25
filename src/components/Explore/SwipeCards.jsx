import React, { useState, useRef } from 'react';
import './SwipeCards.css';

const SWIPE_THRESHOLD = 100; // pixels dragged before a swipe registers

export default function SwipeCards({ products, onSave, onAddToBag }) {
  const [index,    setIndex]    = useState(0);
  const [liked,    setLiked]    = useState([]);    // saved product ids
  const [skipped,  setSkipped]  = useState([]);    // dismissed product ids
  const [offset,   setOffset]   = useState(0);     // drag distance in pixels
  const [isDragging, setIsDragging] = useState(false);
  const [lastAction, setLastAction] = useState(null); // 'like' | 'skip' | null
  const dragStart = useRef(null);

  const isDone = index >= products.length;

  // ── Drag / touch handlers ─────────────────────────────────────────────────

  function onDragStart(clientX) {
    dragStart.current = clientX;
    setIsDragging(true);
    setLastAction(null);
  }

  function onDragMove(clientX) {
    if (!isDragging || dragStart.current === null) return;
    setOffset(clientX - dragStart.current);
  }

  function onDragEnd() {
    if (!isDragging) return;
    setIsDragging(false);
    dragStart.current = null;

    if (offset > SWIPE_THRESHOLD)        completeSwipe('like');
    else if (offset < -SWIPE_THRESHOLD)  completeSwipe('skip');
    else                                  setOffset(0); // snap back
  }

  // Mouse events
  const mouseHandlers = {
    onMouseDown:  (e) => onDragStart(e.clientX),
    onMouseMove:  (e) => { if (isDragging) onDragMove(e.clientX); },
    onMouseUp:    ()  => onDragEnd(),
    onMouseLeave: ()  => { if (isDragging) onDragEnd(); },
  };

  // Touch events
  const touchHandlers = {
    onTouchStart: (e) => onDragStart(e.touches[0].clientX),
    onTouchMove:  (e) => onDragMove(e.touches[0].clientX),
    onTouchEnd:   ()  => onDragEnd(),
  };

  // ── Actions ───────────────────────────────────────────────────────────────

  function completeSwipe(action) {
    setLastAction(action);
    const product = products[index];

    if (action === 'like') {
      setLiked((prev) => [...prev, product.id]);
      onSave?.(product.id, true);
    } else {
      setSkipped((prev) => [...prev, product.id]);
    }

    // Small delay so the fly-out animation plays before the card changes
    setTimeout(() => {
      setIndex((prev) => prev + 1);
      setOffset(0);
      setLastAction(null);
    }, 300);
  }

  function handleLike() { completeSwipe('like'); }
  function handleSkip() { completeSwipe('skip'); }

  function handleRestart() {
    setIndex(0);
    setLiked([]);
    setSkipped([]);
    setOffset(0);
    setLastAction(null);
  }

  // ── Card style (tilt + translate based on drag) ───────────────────────────

  function getCardStyle() {
    if (lastAction === 'like') {
      return { transform: 'translateX(120%) rotate(20deg)', opacity: 0, transition: 'all 0.3s ease' };
    }
    if (lastAction === 'skip') {
      return { transform: 'translateX(-120%) rotate(-20deg)', opacity: 0, transition: 'all 0.3s ease' };
    }
    const rotate = offset * 0.08;
    return {
      transform: `translateX(${offset}px) rotate(${rotate}deg)`,
      transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      cursor: isDragging ? 'grabbing' : 'grab',
    };
  }

  // How strongly the like/skip indicators show (0–1)
  const likeStrength  = Math.min(Math.max(offset / SWIPE_THRESHOLD, 0), 1);
  const skipStrength  = Math.min(Math.max(-offset / SWIPE_THRESHOLD, 0), 1);

  // ── Done screen ───────────────────────────────────────────────────────────

  if (isDone) {
    const savedProducts = products.filter((p) => liked.includes(p.id));
    return (
      <div className="swipe-cards__done">
        <h2 className="swipe-cards__done-title">
          {liked.length > 0 ? `You saved ${liked.length} gift${liked.length !== 1 ? 's' : ''}` : 'Nothing saved yet'}
        </h2>
        {liked.length > 0 ? (
          <div className="swipe-cards__saved-grid">
            {savedProducts.map((p) => (
              <div key={p.id} className="swipe-cards__saved-card">
                <img src={p.image} alt={p.name} />
                <div className="swipe-cards__saved-info">
                  <p className="swipe-cards__saved-name">{p.name}</p>
                  <p className="swipe-cards__saved-price">${p.price}</p>
                  <button
                    className="swipe-cards__saved-cta"
                    onClick={() => onAddToBag?.(p.id)}
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="swipe-cards__done-hint">Try swiping right on anything you like!</p>
        )}
        <button className="swipe-cards__restart" onClick={handleRestart}>
          Start Again
        </button>
      </div>
    );
  }

  // ── Main swipe UI ─────────────────────────────────────────────────────────

  const current  = products[index];
  const next     = products[index + 1];
  const progress = ((index) / products.length) * 100;

  return (
    <div className="swipe-cards">

      {/* Progress */}
      <div className="swipe-cards__progress-wrap">
        <div className="swipe-cards__progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <p className="swipe-cards__progress-label">
        {index + 1} of {products.length}
      </p>

      {/* Instructions */}
      <p className="swipe-cards__hint">
        Drag right to save · Drag left to skip
      </p>

      {/* Card stack */}
      <div className="swipe-cards__stack">

        {/* Card behind (next one) */}
        {next && (
          <div className="swipe-cards__card swipe-cards__card--behind">
            <img src={next.image} alt={next.name} className="swipe-cards__image" />
          </div>
        )}

        {/* Current card */}
        <div
          className="swipe-cards__card swipe-cards__card--front"
          style={getCardStyle()}
          {...mouseHandlers}
          {...touchHandlers}
          role="button"
          aria-label={`${current.name} — drag right to save, left to skip`}
        >
          {/* Like indicator */}
          <div
            className="swipe-cards__indicator swipe-cards__indicator--like"
            style={{ opacity: likeStrength }}
          >
            Save ♥
          </div>

          {/* Skip indicator */}
          <div
            className="swipe-cards__indicator swipe-cards__indicator--skip"
            style={{ opacity: skipStrength }}
          >
            Skip ✕
          </div>

          <img src={current.image} alt={current.name} className="swipe-cards__image" draggable="false" />

          <div className="swipe-cards__info">
            <p className="swipe-cards__reason">{current.reason}</p>
            <h3 className="swipe-cards__name">{current.name}</h3>
            <p className="swipe-cards__price">${current.price}</p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="swipe-cards__controls">
        <button
          className="swipe-cards__btn swipe-cards__btn--skip"
          onClick={handleSkip}
          aria-label="Skip this gift"
        >
          ✕
        </button>
        <button
          className="swipe-cards__btn swipe-cards__btn--like"
          onClick={handleLike}
          aria-label="Save this gift"
        >
          ♥
        </button>
      </div>

    </div>
  );
}
