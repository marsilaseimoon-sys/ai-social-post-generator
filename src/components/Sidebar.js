import React from 'react';
import './Sidebar.css';

const NAV_ITEMS = [
  {
    id: 'generator', label: 'Generate', desc: 'Single post',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
  },
  {
    id: 'bulk', label: 'Bulk Generate', desc: 'All platforms',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  },
  {
    id: 'scheduler', label: 'Scheduler', desc: 'Plan content',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
  },
  {
    id: 'analytics', label: 'Analytics', desc: 'Performance',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
  },
  {
    id: 'history', label: 'History', desc: 'Past posts',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  },
];

export default function Sidebar({ activePage, setActivePage, isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-mark">
          <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
            <path d="M9 1L11.5 6.5H17L12.5 10L14.5 16L9 12.5L3.5 16L5.5 10L1 6.5H6.5L9 1Z" fill="url(#grad)"/>
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="18" y2="18">
                <stop offset="0%" stopColor="#a78bfa"/>
                <stop offset="100%" stopColor="#7c6aff"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="logo-text-wrap">
          <span className="logo-name">PostCraft</span>
          <span className="logo-version">AI Pro</span>
        </div>
      </div>

      <div className="sidebar-section-label">TOOLS</div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-item-icon">{item.icon}</span>
            <div className="nav-item-text">
              <span className="nav-item-label">{item.label}</span>
              <span className="nav-item-desc">{item.desc}</span>
            </div>
            {activePage === item.id && <span className="nav-item-active-bar" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-card">
          <div className="footer-icon">✦</div>
          <div className="footer-text">
            <span className="footer-title">AI Powered</span>
            <span className="footer-sub">Claude API</span>
          </div>
        </div>
        <div className="sidebar-credit">Built by Marsellah</div>
      </div>
    </aside>
  );
}
