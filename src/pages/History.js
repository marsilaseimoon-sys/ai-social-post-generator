import React, { useState } from 'react';
import './History.css';

const PLATFORM_COLORS = {
  Instagram: '#E1306C',
  LinkedIn: '#0077B5',
  'Twitter/X': '#1DA1F2',
  Facebook: '#1877F2',
  TikTok: '#FF0050',
};

export default function History({ history, setHistory }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const platforms = ['All', ...new Set(history.map(h => h.platform))];

  const filtered = history.filter(h => {
    const matchSearch = h.topic.toLowerCase().includes(search.toLowerCase()) ||
      h.post.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || h.platform === filter;
    return matchSearch && matchFilter;
  });

  const clearAll = () => {
    if (window.confirm('Sari history delete karein?')) setHistory([]);
  };

  const deleteOne = (id) => {
    setHistory(prev => prev.filter(h => h.id !== id));
  };

  const copyPost = (text, id) => {
    navigator.clipboard.writeText(text);
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-PK', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="history-page">
      <div className="hist-header">
        <div className="page-header" style={{marginBottom:'1rem'}}>
          <h1>History</h1>
          <p>{history.length} posts generated</p>
        </div>
        {history.length > 0 && (
          <button className="clear-btn" onClick={clearAll}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
            Clear all
          </button>
        )}
      </div>

      {history.length > 0 && (
        <div className="hist-controls">
          <div className="search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="search-icon">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              className="search-input"
              placeholder="Search posts..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            {platforms.map(p => (
              <button
                key={p}
                className={`filter-tab ${filter === p ? 'active' : ''}`}
                onClick={() => setFilter(p)}
                style={{ '--fc': PLATFORM_COLORS[p] }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {history.length === 0 ? (
        <div className="hist-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
          </svg>
          <p>Abhi koi post generate nahi ki</p>
          <small>Generator mein jao aur pehla post banao!</small>
        </div>
      ) : filtered.length === 0 ? (
        <div className="hist-empty">
          <p>Koi result nahi mila</p>
        </div>
      ) : (
        <div className="hist-grid">
          {filtered.map(item => (
            <div key={item.id} className="hist-card">
              <div className="hc-top">
                <div className="hc-badges">
                  <span className="hc-platform" style={{ color: PLATFORM_COLORS[item.platform], background: PLATFORM_COLORS[item.platform] + '18' }}>
                    {item.platform}
                  </span>
                  <span className="hc-tone">{item.tone}</span>
                </div>
                <div className="hc-actions">
                  <button className="hc-copy" onClick={() => copyPost(item.post, item.id)} title="Copy">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                  </button>
                  <button className="hc-del" onClick={() => deleteOne(item.id)} title="Delete">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                    </svg>
                  </button>
                </div>
              </div>

              <p className="hc-topic">{item.topic}</p>
              <p className="hc-preview">{item.post.slice(0, 140)}{item.post.length > 140 ? '…' : ''}</p>

              {item.hashtags?.length > 0 && (
                <div className="hc-tags">
                  {item.hashtags.slice(0, 4).map((t, i) => (
                    <span key={i} className="hc-tag">#{t}</span>
                  ))}
                  {item.hashtags.length > 4 && <span className="hc-tag-more">+{item.hashtags.length - 4}</span>}
                </div>
              )}

              <div className="hc-date">{formatDate(item.createdAt)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
