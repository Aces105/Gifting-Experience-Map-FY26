import React, { useState } from 'react';
import './ProductCard.css';

export default function ProductCard({ product, onSave, onAddToBag }) {
  const [saved, setSaved] = useState(product.isSaved || false);
  const [added, setAdded] = useState(false);

  function handleSave() {
    setSaved(!saved);
    onSave?.(product.id, !saved);
  }

  function handleAddToBag() {
    setAdded(true);
    onAddToBag?.(product.id);
    // Reset the button label after 2 seconds
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <article className="product-card">

      {/* Product Image */}
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />
        {/* Save / heart button — top right corner of image */}
        <button
          className={`product-card__save ${saved ? 'product-card__save--saved' : ''}`}
          onClick={handleSave}
          aria-label={saved ? 'Remove from saved' : 'Save gift'}
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>

      {/* Product Info */}
      <div className="product-card__body">
        <p className="product-card__reason">{product.reason}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">${product.price}</p>
      </div>

      {/* Add to Bag */}
      <button
        className={`product-card__cta ${added ? 'product-card__cta--added' : ''}`}
        onClick={handleAddToBag}
      >
        {added ? '✓ Added to Bag' : 'Add to Bag'}
      </button>

    </article>
  );
}
