import React, { useState } from 'react';
import { useGeneratePost } from '../hooks/useGeneratePost';
import PlatformSelector from '../components/PlatformSelector';
import ToneSelector from '../components/ToneSelector';
import OptionsPanel from '../components/OptionsPanel';
import ResultCard from '../components/ResultCard';
import './Generator.css';

const SAMPLES = ['AI ka future aur Pakistan ka tech sector','Mera naya React project launch hua','Monday motivation for developers','My freelancing journey on Upwork','Why Computer Science is the best field'];

export default function Generator({ addToHistory }) {
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [tone, setTone] = useState('Professional');
  const [language, setLanguage] = useState('English');
  const [postLength, setPostLength] = useState('medium');
  const [includeEmoji, setIncludeEmoji] = useState(true);
  const [includeHashtags, setIncludeHashtags] = useState(true);
  const [result, setResult] = useState(null);
  const [variations, setVariations] = useState([]);
  const [activeVariation, setActiveVariation] = useState(0);
  const { generate, loading, error } = useGeneratePost();

  const handleGenerate = async (variationMode = false) => {
    if (!topic.trim()) return;
    const data = await generate({ topic, platform, tone, language, includeEmoji, includeHashtags, postLength });
    if (!data) return;
    if (variationMode && result) { const nv = [...variations, result]; setVariations(nv); setActiveVariation(nv.length); }
    else { setVariations([]); setActiveVariation(0); }
    setResult(data); addToHistory(data);
  };

  const allVersions = [...variations, result].filter(Boolean);

  return (
    <div className="generator">
      <div className="page-header">
        <h1>Generate Post</h1>
        <p>Topic do — AI platform-ready caption, hashtags aur image prompt banaye ga</p>
      </div>
      <div className="gen-layout">
        <div className="gen-left">
          <div className="form-section">
            <div className="section-title">Platform</div>
            <PlatformSelector selected={platform} onChange={setPlatform} />
          </div>
          <div className="form-section">
            <div className="section-title">Tone</div>
            <ToneSelector selected={tone} onChange={setTone} />
          </div>
          <div className="form-section">
            <div className="label-row">
              <div className="section-title">Topic</div>
              <span className="char-hint">{topic.length}/500</span>
            </div>
            <textarea className="topic-input" placeholder="Jaise: Mera naya AI project launch hua hai..." value={topic} onChange={e => setTopic(e.target.value.slice(0, 500))} rows={4} />
            <div className="sample-topics">
              <span className="sample-label">Ideas:</span>
              {SAMPLES.slice(0, 3).map((s, i) => <button key={i} className="sample-chip" onClick={() => setTopic(s)}>{s}</button>)}
            </div>
          </div>
          <div className="form-section">
            <div className="section-title">Options</div>
            <OptionsPanel language={language} setLanguage={setLanguage} postLength={postLength} setPostLength={setPostLength} includeEmoji={includeEmoji} setIncludeEmoji={setIncludeEmoji} includeHashtags={includeHashtags} setIncludeHashtags={setIncludeHashtags} />
          </div>
          <div className="action-btns">
            <button className="generate-btn" onClick={() => handleGenerate(false)} disabled={loading || !topic.trim()}>
              {loading ? <span className="btn-loading"><span className="spinner" />Generating...</span> : <>✦ Generate Post</>}
            </button>
            {result && <button className="variation-btn" onClick={() => handleGenerate(true)} disabled={loading}>⟳ Variation</button>}
          </div>
          {error && <div className="error-banner">⚠ {error}</div>}
        </div>
        <div className="gen-right">
          {!result && !loading && <div className="empty-state"><div className="empty-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div><p className="empty-title">Post yahan aayegi</p><p className="empty-sub">Topic likho aur generate karo</p></div>}
          {loading && <div className="loading-state"><div className="loading-orb" /><p className="loading-text">AI likh raha hai...</p><p className="loading-sub">{platform} ke liye post bana raha hai</p></div>}
          {result && !loading && (<>
            {allVersions.length > 1 && <div className="variation-tabs">{allVersions.map((_, i) => <button key={i} className={`var-tab ${activeVariation === i ? 'active' : ''}`} onClick={() => { setActiveVariation(i); setResult(allVersions[i]); }}>v{i + 1}</button>)}</div>}
            <ResultCard result={result} />
          </>)}
        </div>
      </div>
    </div>
  );
}
