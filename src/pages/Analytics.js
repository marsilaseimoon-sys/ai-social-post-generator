import React, { useMemo } from 'react';
import './Analytics.css';

const PLATFORM_COLORS = { Instagram: '#E1306C', LinkedIn: '#0077B5', 'Twitter/X': '#1DA1F2', Facebook: '#1877F2', TikTok: '#FF0050' };

export default function Analytics({ history, scheduled }) {
  const stats = useMemo(() => {
    if (!history.length) return null;
    const byPlatform = {};
    const byTone = {};
    const byDay = {};
    history.forEach(h => {
      byPlatform[h.platform] = (byPlatform[h.platform] || 0) + 1;
      byTone[h.tone] = (byTone[h.tone] || 0) + 1;
      const day = new Date(h.createdAt).toLocaleDateString('en-PK', { weekday: 'short' });
      byDay[day] = (byDay[day] || 0) + 1;
    });
    const topPlatform = Object.entries(byPlatform).sort((a, b) => b[1] - a[1])[0];
    const topTone = Object.entries(byTone).sort((a, b) => b[1] - a[1])[0];
    const avgPerDay = (history.length / Math.max(1, Object.keys(byDay).length)).toFixed(1);
    return { byPlatform, byTone, byDay, topPlatform, topTone, avgPerDay };
  }, [history, scheduled]);

  const maxPlatform = stats ? Math.max(...Object.values(stats.byPlatform)) : 1;
  const maxTone = stats ? Math.max(...Object.values(stats.byTone)) : 1;

  return (
    <div className="analytics-page">
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Aapke posts ki performance aur patterns</p>
      </div>

      {!history.length ? (
        <div className="empty-state">
          <div className="empty-icon" style={{fontSize:40,opacity:0.3}}>↗</div>
          <p className="empty-title">Abhi koi data nahi</p>
          <p className="empty-sub">Posts generate karo — analytics yahan dikhega</p>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total Posts</span>
              <span className="stat-value">{history.length}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Scheduled</span>
              <span className="stat-value">{scheduled.length}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Top Platform</span>
              <span className="stat-value" style={{ color: PLATFORM_COLORS[stats.topPlatform?.[0]] }}>{stats.topPlatform?.[0] || '—'}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Avg / Day</span>
              <span className="stat-value">{stats.avgPerDay}</span>
            </div>
          </div>

          <div className="charts-grid">
            <div className="chart-card">
              <h3 className="chart-title">Posts by Platform</h3>
              <div className="bar-chart">
                {Object.entries(stats.byPlatform).sort((a,b) => b[1]-a[1]).map(([p, count]) => (
                  <div key={p} className="bar-row">
                    <span className="bar-label">{p}</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${(count / maxPlatform) * 100}%`, background: PLATFORM_COLORS[p] || 'var(--accent)' }} />
                    </div>
                    <span className="bar-count">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="chart-card">
              <h3 className="chart-title">Posts by Tone</h3>
              <div className="bar-chart">
                {Object.entries(stats.byTone).sort((a,b) => b[1]-a[1]).map(([t, count]) => (
                  <div key={t} className="bar-row">
                    <span className="bar-label">{t}</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${(count / maxTone) * 100}%`, background: 'var(--accent)' }} />
                    </div>
                    <span className="bar-count">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="chart-card full-width">
              <h3 className="chart-title">Recent Activity</h3>
              <div className="activity-list">
                {history.slice(0, 8).map((h, i) => (
                  <div key={i} className="activity-row">
                    <span className="act-platform" style={{ color: PLATFORM_COLORS[h.platform] }}>{h.platform}</span>
                    <span className="act-topic">{h.topic}</span>
                    <span className="act-tone">{h.tone}</span>
                    <span className="act-date">{new Date(h.createdAt).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
