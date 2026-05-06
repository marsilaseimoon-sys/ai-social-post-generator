import React from 'react';
import './Header.css';

const NAV = [
  { id: 'generator', label: 'Generate', icon: '✦' },
  { id: 'bulk', label: 'Bulk', icon: '⊞' },
  { id: 'scheduler', label: 'Schedule', icon: '◷' },
  { id: 'analytics', label: 'Analytics', icon: '↗' },
  { id: 'history', label: 'History', icon: '◴' },
];

export default function Header({ activePage, setActivePage }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <div className="logo-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 1L11.5 6.5H17L12.5 10L14.5 16L9 12.5L3.5 16L5.5 10L1 6.5H6.5L9 1Z" fill="#7c6aff"/>
            </svg>
          </div>
          <span className="logo-text">PostCraft<span className="logo-ai"> AI</span></span>
        </div>
        <nav className="nav">
          {NAV.map(n => (
            <button
              key={n.id}
              className={`nav-btn ${activePage === n.id ? 'active' : ''}`}
              onClick={() => setActivePage(n.id)}
            >
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
