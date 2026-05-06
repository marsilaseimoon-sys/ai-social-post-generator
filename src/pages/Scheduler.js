import React, { useState } from 'react';
import './Scheduler.css';

const PLATFORM_COLORS = { Instagram: '#E1306C', LinkedIn: '#0077B5', 'Twitter/X': '#1DA1F2', Facebook: '#1877F2', TikTok: '#FF0050' };
const TIMES = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00'];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDay(year, month) {
  return new Date(year, month, 1).getDay();
}

export default function Scheduler({ scheduled, setScheduled, history, addScheduled }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ platform: 'Instagram', topic: '', time: '10:00', note: '' });
  const [fromHistory, setFromHistory] = useState('');

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDay(viewYear, viewMonth);
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  const getScheduledForDay = (d) => scheduled.filter(s => {
    const dt = new Date(s.scheduledDate);
    return dt.getFullYear() === viewYear && dt.getMonth() === viewMonth && dt.getDate() === d;
  });

  const handleSchedule = () => {
    if (!form.topic.trim() || !selectedDay) return;
    const scheduledDate = new Date(viewYear, viewMonth, selectedDay, ...form.time.split(':').map(Number)).toISOString();
    addScheduled({ ...form, scheduledDate, id: Date.now(), status: 'pending' });
    setShowForm(false);
    setForm({ platform: 'Instagram', topic: '', time: '10:00', note: '' });
  };

  const deleteScheduled = (id) => setScheduled(prev => prev.filter(s => s.id !== id));

  const dayScheduled = selectedDay ? getScheduledForDay(selectedDay) : [];

  return (
    <div className="scheduler-page">
      <div className="page-header">
        <h1>Scheduler</h1>
        <p>Posts plan karo — calendar pe date choose karo</p>
      </div>

      <div className="sched-layout">
        <div className="calendar-wrap">
          <div className="cal-header">
            <button className="cal-nav" onClick={() => { if(viewMonth===0){setViewMonth(11);setViewYear(y=>y-1);}else setViewMonth(m=>m-1); }}>‹</button>
            <span className="cal-title">{MONTHS[viewMonth]} {viewYear}</span>
            <button className="cal-nav" onClick={() => { if(viewMonth===11){setViewMonth(0);setViewYear(y=>y+1);}else setViewMonth(m=>m+1); }}>›</button>
          </div>
          <div className="cal-grid">
            {DAYS.map(d => <div key={d} className="cal-day-name">{d}</div>)}
            {Array(firstDay).fill(null).map((_, i) => <div key={`e${i}`} className="cal-cell empty" />)}
            {Array(daysInMonth).fill(null).map((_, i) => {
              const d = i + 1;
              const isToday = d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
              const dots = getScheduledForDay(d);
              return (
                <div key={d} className={`cal-cell ${isToday?'today':''} ${selectedDay===d?'selected':''} ${dots.length?'has-posts':''}`} onClick={() => { setSelectedDay(d); setShowForm(false); }}>
                  <span className="cal-num">{d}</span>
                  {dots.length > 0 && <div className="cal-dots">{dots.slice(0,3).map((s,i) => <span key={i} className="cal-dot" style={{background: PLATFORM_COLORS[s.platform]||'var(--accent)'}} />)}</div>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="day-panel">
          {!selectedDay ? (
            <div className="empty-state">
              <div style={{fontSize:32,opacity:0.3}}>◷</div>
              <p style={{fontSize:15,color:'var(--text-secondary)'}}>Calendar pe date click karo</p>
            </div>
          ) : (
            <>
              <div className="day-header">
                <h2 className="day-title">{MONTHS[viewMonth]} {selectedDay}, {viewYear}</h2>
                <button className="add-post-btn" onClick={() => setShowForm(!showForm)}>+ Schedule Post</button>
              </div>

              {showForm && (
                <div className="sched-form">
                  <div className="form-row-inline">
                    <div className="form-field">
                      <label>Platform</label>
                      <select value={form.platform} onChange={e => setForm({...form, platform: e.target.value})}>
                        {['Instagram','LinkedIn','Twitter/X','Facebook','TikTok'].map(p => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                    <div className="form-field">
                      <label>Time</label>
                      <select value={form.time} onChange={e => setForm({...form, time: e.target.value})}>
                        {TIMES.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  {history.length > 0 && (
                    <div className="form-field">
                      <label>History se choose karo (optional)</label>
                      <select value={fromHistory} onChange={e => { setFromHistory(e.target.value); const h = history.find(x => x.id === Number(e.target.value)); if(h) setForm(f => ({...f, topic: h.topic, platform: h.platform})); }}>
                        <option value="">— Naya topic likho —</option>
                        {history.slice(0,20).map(h => <option key={h.id} value={h.id}>{h.platform}: {h.topic.slice(0,40)}</option>)}
                      </select>
                    </div>
                  )}
                  <div className="form-field">
                    <label>Topic</label>
                    <input type="text" placeholder="Post ka topic..." value={form.topic} onChange={e => setForm({...form, topic: e.target.value})} />
                  </div>
                  <div className="form-field">
                    <label>Note (optional)</label>
                    <input type="text" placeholder="Koi bhi note..." value={form.note} onChange={e => setForm({...form, note: e.target.value})} />
                  </div>
                  <div className="form-actions">
                    <button className="confirm-btn" onClick={handleSchedule}>✓ Schedule</button>
                    <button className="cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
                  </div>
                </div>
              )}

              {dayScheduled.length === 0 && !showForm && (
                <div className="empty-day">Koi post schedule nahi is din ke liye</div>
              )}

              <div className="sched-list">
                {dayScheduled.sort((a,b) => new Date(a.scheduledDate)-new Date(b.scheduledDate)).map(s => (
                  <div key={s.id} className="sched-item">
                    <div className="sched-time">{new Date(s.scheduledDate).toLocaleTimeString('en-PK',{hour:'2-digit',minute:'2-digit'})}</div>
                    <div className="sched-content">
                      <span className="sched-platform" style={{color: PLATFORM_COLORS[s.platform]}}>{s.platform}</span>
                      <span className="sched-topic">{s.topic}</span>
                      {s.note && <span className="sched-note">{s.note}</span>}
                    </div>
                    <button className="del-btn" onClick={() => deleteScheduled(s.id)}>✕</button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
