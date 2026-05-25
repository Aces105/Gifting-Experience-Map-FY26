import React, { useState } from 'react';
import './GiftBuddyMessage.css';

export default function GiftBuddyMessage({ message, onAddToBag, onSave }) {
  const isBuddy = message.role === 'buddy';

  return (
    <div className={`buddy-msg ${isBuddy ? 'buddy-msg--buddy' : 'buddy-msg--user'}`}>

      {isBuddy && (
        <div className="buddy-msg__avatar" aria-hidden="true">🎁</div>
      )}

      <div className="buddy-msg__body">
        <p className="buddy-msg__text">{message.text}</p>

        {/* Product results attached to this message */}
        {message.products?.length > 0 && (
          <div className="buddy-msg__products">
            {message.products.map((product) => (
              <BuddyProductCard
                key={product.id}
                product={product}
                onAddToBag={onAddToBag}
                onSave={onSave}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

// Compact product card designed for the chat layout
function BuddyProductCard({ product, onAddToBag, onSave }) {
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);

  function handleSave() {
    setSaved(!saved);
    onSave?.(product.id, !saved);
  }

  function handleAdd() {
    setAdded(true);
    onAddToBag?.(product.id);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="buddy-product">
      <img src={product.image} alt={product.name} className="buddy-product__image" />
      <div className="buddy-product__info">
        <p className="buddy-product__reason">{product.reason}</p>
        <p className="buddy-product__name">{product.name}</p>
        <p className="buddy-product__price">${product.price}</p>
      </div>
      <div className="buddy-product__actions">
        <button
          className={`buddy-product__save ${saved ? 'buddy-product__save--saved' : ''}`}
          onClick={handleSave}
          aria-label={saved ? 'Saved' : 'Save'}
        >
          {saved ? '♥' : '♡'}
        </button>
        <button
          className={`buddy-product__add ${added ? 'buddy-product__add--done' : ''}`}
          onClick={handleAdd}
        >
          {added ? '✓ Added' : 'Add to Bag'}
        </button>
      </div>
    </div>
  );
}
