import React from 'react';
import './ToneSelector.css';

const TONES = [
  { name: 'Professional', emoji: '💼' },
  { name: 'Casual & Fun', emoji: '🎉' },
  { name: 'Motivational', emoji: '🔥' },
  { name: 'Educational', emoji: '📚' },
  { name: 'Promotional', emoji: '📣' },
  { name: 'Storytelling', emoji: '✍️' },
];

export default function ToneSelector({ selected, onChange }) {
  return (
    <div className="tone-grid">
      {TONES.map(t => (
        <button
          key={t.name}
          className={`tone-chip ${selected === t.name ? 'active' : ''}`}
          onClick={() => onChange(t.name)}
        >
          <span className="tone-emoji">{t.emoji}</span>
          {t.name}
        </button>
      ))}
    </div>
  );
}
