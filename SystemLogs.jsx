import React, { useEffect, useRef, useState } from 'react';
import { Terminal, Trash2 } from 'lucide-react';

const LEVEL_COLORS = {
  info: '#38bdf8',
  success: '#34d399',
  warn: '#fbbf24',
  error: '#fb7185',
};

export default function SystemLogs({ logs, onClearLogs }) {
  const [autoScroll, setAutoScroll] = useState(true);
  const endRef = useRef(null);

  useEffect(() => {
    if (autoScroll && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, autoScroll]);

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">System Log & Serial Terminal</h1>
          <p className="section-desc">
            Timestamped ESP32 initialization, GPIO PWM updates, Wi-Fi simulation events, and mobile app commands.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: '#cbd5e1', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={autoScroll}
              onChange={(e) => setAutoScroll(e.target.checked)}
            />
            Auto-scroll
          </label>
          <button type="button" className="btn btn-danger btn-sm" onClick={onClearLogs}>
            <Trash2 size={14} /> Clear Logs
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <Terminal size={17} color="#22d3ee" />
            ESP32 Serial Monitor (115200 baud — Simulated)
          </div>
          <span className="badge badge-sim">{logs.length} EVENTS</span>
        </div>

        <div className="terminal-box">
          {logs.length === 0 ? (
            <div style={{ color: '#64748b' }}>
              [terminal cleared] Click START EXPERIMENT or toggle a smart light to view live logs.
            </div>
          ) : (
            logs.map((entry) => (
              <div key={entry.id} className="log-line">
                <span className="log-time">[{entry.timestamp}]</span>
                <span className="log-tag" style={{ color: LEVEL_COLORS[entry.level] || '#38bdf8' }}>
                  [{entry.tag}]
                </span>
                <span style={{ color: '#e2e8f0' }}>{entry.message}</span>
              </div>
            ))
          )}
          <div ref={endRef} />
        </div>
      </div>
    </div>
  );
}
