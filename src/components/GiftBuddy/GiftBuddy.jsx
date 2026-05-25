import React, { useState, useRef, useEffect } from 'react';
import GiftBuddyMessage from './GiftBuddyMessage';
import GiftBuddySuggestions from './GiftBuddySuggestions';
import { ALL_PRODUCTS } from '../../data/products';
import './GiftBuddy.css';

// ── Simple keyword-based matching ─────────────────────────────────────────────
// In production this would call a real AI API.
// For now it reads the shopper's message and finds matching products.

function findGifts(message) {
  const text = message.toLowerCase();

  const recipientMap = {
    mum: 'her', mom: 'her', mother: 'her', wife: 'her', girlfriend: 'her',
    sister: 'her', her: 'her', she: 'her',
    dad: 'him', father: 'him', husband: 'him', boyfriend: 'him',
    brother: 'him', him: 'him', he: 'him',
    friend: 'them', partner: 'them', colleague: 'them', them: 'them',
    kid: 'kids', child: 'kids', daughter: 'kids', son: 'kids',
  };

  const interestMap = {
    cook: 'cooking', food: 'cooking', kitchen: 'cooking', chef: 'cooking',
    garden: 'outdoors', outdoor: 'outdoors', hike: 'outdoors', camping: 'outdoors',
    home: 'home', house: 'home', candle: 'home', decor: 'home',
    fashion: 'fashion', clothes: 'fashion', style: 'fashion',
    wellness: 'wellness', yoga: 'wellness', spa: 'wellness', relax: 'wellness',
    tech: 'tech', gadget: 'tech', phone: 'tech',
    art: 'arts', creative: 'arts', paint: 'arts', craft: 'arts',
    sport: 'sports', gym: 'sports', fitness: 'sports', run: 'sports',
    travel: 'travel', trip: 'travel', adventure: 'travel',
    music: 'music', film: 'music', movie: 'music',
    pet: 'pets', dog: 'pets', cat: 'pets',
  };

  const budgetMap = [
    { pattern: /under \$?25|less than \$?25|\$?25 or less/,   bucket: 'under-25'  },
    { pattern: /under \$?50|around \$?[23]\d|cheap/,          bucket: 'under-25'  },
    { pattern: /under \$?75|around \$?[456]\d|\$?50/,         bucket: '25-75'     },
    { pattern: /under \$?150|around \$?[789]\d|100|\$?100/,   bucket: '75-150'    },
    { pattern: /luxury|splurge|\$?1[5-9]\d|\$?200|generous/,  bucket: '150-plus'  },
  ];

  const occasionMap = {
    birthday: 'birthday', 'mothers day': 'mothers-day', mother: 'mothers-day',
    'fathers day': 'fathers-day', christmas: 'christmas', anniversary: 'anniversary',
    valentine: 'valentines', easter: 'easter', graduation: 'graduation',
    baby: 'new-baby', 'new home': 'new-home', 'just because': 'just-because',
  };

  // Detect recipient
  let recipient = null;
  for (const [word, value] of Object.entries(recipientMap)) {
    if (text.includes(word)) { recipient = value; break; }
  }

  // Detect interests
  const interests = [];
  for (const [word, value] of Object.entries(interestMap)) {
    if (text.includes(word) && !interests.includes(value)) interests.push(value);
  }

  // Detect budget
  let budget = null;
  for (const { pattern, bucket } of budgetMap) {
    if (pattern.test(text)) { budget = bucket; break; }
  }

  // Detect occasion
  let occasion = null;
  for (const [word, value] of Object.entries(occasionMap)) {
    if (text.includes(word)) { occasion = value; break; }
  }

  // Filter products
  let results = ALL_PRODUCTS.filter((p) => {
    if (recipient && !p.recipients.includes(recipient)) return false;
    if (budget    && p.priceBucket !== budget)          return false;
    if (occasion  && !p.occasions.includes(occasion))   return false;
    if (interests.length > 0) {
      return interests.some((i) => p.interests.includes(i));
    }
    return true;
  });

  // If nothing matched, return a broad set
  if (results.length === 0) results = ALL_PRODUCTS.slice(0, 4);

  return results.slice(0, 4);
}

function buildReply(message, products) {
  const text = message.toLowerCase();

  if (products.length === 0) {
    return "Hmm, I couldn't find anything that matches exactly — try describing them a bit differently, like what they're into or what your budget is.";
  }

  const openers = [
    `I've got some ideas for you! Here's what stood out:`,
    `Great — based on what you said, these caught my eye:`,
    `Here are a few I think they'd love:`,
    `Nice! These feel like a great match:`,
  ];

  const opener = openers[Math.floor(Math.random() * openers.length)];
  return opener;
}

// ── Quick suggestion chips ────────────────────────────────────────────────────

const SUGGESTIONS = [
  "Gift for my mum who loves cooking, around $50",
  "Something for him under $75, into the outdoors",
  "Anniversary gift, romantic, around $100",
  "Birthday present for a kid, playful, under $30",
  "Luxury gift for her, wellness, no budget limit",
];

// ── Component ─────────────────────────────────────────────────────────────────

const WELCOME_MESSAGE = {
  id: 0,
  role: 'buddy',
  text: "Hi! I'm your Gift Buddy 👋 Tell me a little about the person you're shopping for — who they are, what they're into, and roughly what you'd like to spend. I'll find the perfect gift.",
  products: [],
};

export default function GiftBuddy({ onAddToBag, onSave }) {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input,    setInput]    = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  function handleSend(text) {
    const userText = (text || input).trim();
    if (!userText) return;

    const userMessage = { id: Date.now(), role: 'user', text: userText, products: [] };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate the buddy "thinking" for a moment before replying
    setTimeout(() => {
      const products = findGifts(userText);
      const reply    = buildReply(userText, products);
      const buddyMessage = {
        id: Date.now() + 1,
        role: 'buddy',
        text: reply,
        products,
      };
      setMessages((prev) => [...prev, buddyMessage]);
      setIsTyping(false);
    }, 900);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="gift-buddy">

      {/* Message thread */}
      <div className="gift-buddy__thread">
        {messages.map((msg) => (
          <GiftBuddyMessage
            key={msg.id}
            message={msg}
            onAddToBag={onAddToBag}
            onSave={onSave}
          />
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="gift-buddy__typing">
            <span /><span /><span />
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick suggestion chips — only shown at the start */}
      {messages.length <= 1 && (
        <GiftBuddySuggestions
          suggestions={SUGGESTIONS}
          onSelect={(s) => handleSend(s)}
        />
      )}

      {/* Input bar */}
      <div className="gift-buddy__input-bar">
        <input
          ref={inputRef}
          className="gift-buddy__input"
          type="text"
          placeholder="Tell me about the person you're shopping for…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Message Gift Buddy"
        />
        <button
          className="gift-buddy__send"
          onClick={() => handleSend()}
          disabled={!input.trim() || isTyping}
          aria-label="Send message"
        >
          Send
        </button>
      </div>

    </div>
  );
}
