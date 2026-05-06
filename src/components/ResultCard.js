import React, { useState } from 'react';
import './ResultCard.css';

const LIMITS = { Instagram: 2200, LinkedIn: 3000, 'Twitter/X': 280, Facebook: 63206, TikTok: 2200 };

export default function ResultCard({ result, showImagePrompt = true }) {
  const [copied, setCopied] = useState(false);
  const [imgCopied, setImgCopied] = useState(false);
  const [showImg, setShowImg] = useState(false);
  const { post, hashtags, platform, tone, imagePrompt } = result;
  const limit = LIMITS[platform] || 2200;
  const fullText = post + (hashtags.length ? '\n\n' + hashtags.map(t => '#' + t).join(' ') : '');
  const pct = Math.min((fullText.length / limit) * 100, 100);

  const copy = () => { navigator.clipboard.writeText(fullText); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const copyImg = () => { navigator.clipboard.writeText(imagePrompt); setImgCopied(true); setTimeout(() => setImgCopied(false), 2000); };

  return (
    <div className="result-card">
      <div className="rc-header">
        <div className="rc-meta">
          <span className="rc-platform">{platform}</span>
          <span className="rc-dot">·</span>
          <span className="rc-tone">{tone}</span>
        </div>
        <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={copy}>
          {copied ? '✓ Copied!' : '⎘ Copy'}
        </button>
      </div>
      <div className="rc-body"><p className="post-text">{post}</p></div>
      {hashtags.length > 0 && (
        <div className="rc-hashtags">
          <div className="tags-row">{hashtags.map((t, i) => <span key={i} className="tag">#{t}</span>)}</div>
        </div>
      )}
      {showImagePrompt && imagePrompt && (
        <div className="rc-image-prompt">
          <button className="img-toggle" onClick={() => setShowImg(!showImg)}>
            🎨 AI Image Prompt {showImg ? '▲' : '▼'}
          </button>
          {showImg && (
            <div className="img-prompt-box">
              <p>{imagePrompt}</p>
              <button className={`copy-btn small ${imgCopied ? 'copied' : ''}`} onClick={copyImg}>
                {imgCopied ? '✓ Copied!' : 'Copy prompt'}
              </button>
            </div>
          )}
        </div>
      )}
      <div className="rc-footer">
        <div className="char-bar-wrap">
          <div className="char-bar">
            <div className="char-fill" style={{ width: `${pct}%`, background: pct > 90 ? '#f87171' : pct > 70 ? '#fbbf24' : 'var(--accent)' }} />
          </div>
          <span className="char-info">{fullText.length} / {limit.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
