import React, { useState } from 'react';
import { useBulkGenerate } from '../hooks/useGeneratePost';
import ToneSelector from '../components/ToneSelector';
import OptionsPanel from '../components/OptionsPanel';
import ResultCard from '../components/ResultCard';
import './BulkGenerator.css';

const ALL_PLATFORMS = ['Instagram', 'LinkedIn', 'Twitter/X', 'Facebook', 'TikTok'];

export default function BulkGenerator({ addToHistory }) {
  const [topic, setTopic] = useState('');
  const [platforms, setPlatforms] = useState(['Instagram', 'LinkedIn']);
  const [tone, setTone] = useState('Professional');
  const [language, setLanguage] = useState('English');
  const [postLength, setPostLength] = useState('medium');
  const [includeEmoji, setIncludeEmoji] = useState(true);
  const [includeHashtags, setIncludeHashtags] = useState(true);
  const { generateBulk, loading, progress, results } = useBulkGenerate();

  const togglePlatform = (p) => setPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);

  const handleGenerate = async () => {
    if (!topic.trim() || platforms.length === 0) return;
    const out = await generateBulk({ topic, platforms, tone, language, includeEmoji, includeHashtags, postLength });
    out.forEach(r => addToHistory(r));
  };

  return (
    <div className="bulk-page">
      <div className="page-header">
        <div className="hero-badge">⊞ Bulk Mode</div>
        <h1 className="hero-title">Bulk Post Generator</h1>
        <p className="hero-sub">Ek topic se sab platforms ke liye posts ek saath banao</p>
      </div>

      <div className="bulk-layout">
        <div className="bulk-left">
          <section className="form-section">
            <label className="form-label">Platforms select karo</label>
            <div className="platform-check-grid">
              {ALL_PLATFORMS.map(p => (
                <label key={p} className={`platform-check ${platforms.includes(p) ? 'active' : ''}`}>
                  <input type="checkbox" checked={platforms.includes(p)} onChange={() => togglePlatform(p)} />
                  {p}
                </label>
              ))}
            </div>
            <p className="hint">{platforms.length} platform{platforms.length !== 1 ? 's' : ''} selected</p>
          </section>

          <section className="form-section">
            <label className="form-label">Tone</label>
            <ToneSelector selected={tone} onChange={setTone} />
          </section>

          <section className="form-section">
            <div className="label-row">
              <label className="form-label">Topic</label>
              <span className="char-hint">{topic.length}/500</span>
            </div>
            <textarea className="topic-input" placeholder="Topic likho — sab platforms ke liye alag post banega..." value={topic} onChange={e => setTopic(e.target.value.slice(0, 500))} rows={4} />
          </section>

          <section className="form-section">
            <label className="form-label">Options</label>
            <OptionsPanel language={language} setLanguage={setLanguage} postLength={postLength} setPostLength={setPostLength} includeEmoji={includeEmoji} setIncludeEmoji={setIncludeEmoji} includeHashtags={includeHashtags} setIncludeHashtags={setIncludeHashtags} />
          </section>

          <button className="generate-btn" onClick={handleGenerate} disabled={loading || !topic.trim() || platforms.length === 0}>
            {loading ? (
              <span className="btn-loading">
                <span className="spinner" />
                {progress}% — Generating...
              </span>
            ) : (
              <>⊞ Generate {platforms.length} Posts</>
            )}
          </button>

          {loading && (
            <div className="progress-wrap">
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
              <span className="progress-label">{progress}%</span>
            </div>
          )}
        </div>

        <div className="bulk-right">
          {results.length === 0 && !loading && (
            <div className="empty-state">
              <div className="empty-icon">⊞</div>
              <p className="empty-title">Posts yahan aayenge</p>
              <p className="empty-sub">Platforms choose karo aur generate dabao</p>
            </div>
          )}
          <div className="bulk-results">
            {results.map((r, i) => <ResultCard key={i} result={r} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
