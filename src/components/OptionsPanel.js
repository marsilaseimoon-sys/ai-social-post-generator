import React from 'react';
import './OptionsPanel.css';

const LANGUAGES = ['English', 'Urdu', 'Hindi', 'Arabic', 'Spanish', 'French'];
const LENGTHS = [
  { value: 'short', label: 'Short', desc: '<100 words' },
  { value: 'medium', label: 'Medium', desc: '100-200' },
  { value: 'long', label: 'Long', desc: '200-300' },
];

export default function OptionsPanel({
  language, setLanguage,
  postLength, setPostLength,
  includeEmoji, setIncludeEmoji,
  includeHashtags, setIncludeHashtags,
}) {
  return (
    <div className="options-panel">
      <div className="opt-row">
        <span className="opt-label">Language</span>
        <select
          className="opt-select"
          value={language}
          onChange={e => setLanguage(e.target.value)}
        >
          {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>

      <div className="opt-row">
        <span className="opt-label">Length</span>
        <div className="length-btns">
          {LENGTHS.map(l => (
            <button
              key={l.value}
              className={`length-btn ${postLength === l.value ? 'active' : ''}`}
              onClick={() => setPostLength(l.value)}
            >
              {l.label}
              <span className="length-desc">{l.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="opt-toggles">
        <label className="toggle-row">
          <span className="opt-label">Emojis</span>
          <div
            className={`toggle ${includeEmoji ? 'on' : ''}`}
            onClick={() => setIncludeEmoji(!includeEmoji)}
          >
            <div className="toggle-thumb" />
          </div>
        </label>

        <label className="toggle-row">
          <span className="opt-label">Hashtags</span>
          <div
            className={`toggle ${includeHashtags ? 'on' : ''}`}
            onClick={() => setIncludeHashtags(!includeHashtags)}
          >
            <div className="toggle-thumb" />
          </div>
        </label>
      </div>
    </div>
  );
}
