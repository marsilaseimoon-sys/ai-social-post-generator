import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Generator from './pages/Generator';
import BulkGenerator from './pages/BulkGenerator';
import History from './pages/History';
import Analytics from './pages/Analytics';
import Scheduler from './pages/Scheduler';
import './App.css';

export default function App() {
  const [activePage, setActivePage] = useState('generator');
  const [history, setHistory] = useState([]);
  const [scheduled, setScheduled] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const addToHistory = (item) => setHistory(prev => [item, ...prev].slice(0, 100));
  const addScheduled = (item) => setScheduled(prev => [...prev, item]);

  const pages = {
    generator: <Generator addToHistory={addToHistory} />,
    bulk: <BulkGenerator addToHistory={addToHistory} />,
    scheduler: <Scheduler scheduled={scheduled} setScheduled={setScheduled} history={history} addScheduled={addScheduled} />,
    analytics: <Analytics history={history} scheduled={scheduled} />,
    history: <History history={history} setHistory={setHistory} />,
  };

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} setActivePage={(p) => { setActivePage(p); setSidebarOpen(false); }} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-main">
        <div className="topbar">
          <button className="menu-toggle" onClick={() => setSidebarOpen(o => !o)}>
            <span /><span /><span />
          </button>
          <div className="topbar-breadcrumb">
            <span className="breadcrumb-app">PostCraft AI</span>
            <span className="breadcrumb-sep">›</span>
            <span className="breadcrumb-page">{activePage.charAt(0).toUpperCase() + activePage.slice(1)}</span>
          </div>
          <div className="topbar-right">
            <div className="topbar-badge">
              <span className="pulse-dot" />
              AI Ready
            </div>
          </div>
        </div>
        <div className="page-content">
          {pages[activePage]}
        </div>
      </div>
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
    </div>
  );
}
