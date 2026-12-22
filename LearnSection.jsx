import React, { useState } from 'react';
import { BookOpen, Search, Cpu } from 'lucide-react';
import { LEARN_TOPICS } from '../data/labData';

export default function LearnSection() {
  const [query, setQuery] = useState('');

  const filtered = LEARN_TOPICS.filter(
    (t) =>
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.explanation.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Learn Smart Lighting & IoT Concepts</h1>
          <p className="section-desc">
            Beginner-friendly engineering guide with architecture diagrams, real-world examples, and core principles.
          </p>
        </div>

        <div style={{ position: 'relative', minWidth: '240px' }}>
          <Search
            size={15}
            color="#64748b"
            style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            className="input"
            style={{ paddingLeft: '2rem' }}
            placeholder="Search topics (e.g. PWM, ESP32)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Visual Architecture Diagram */}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="card-header">
          <div className="card-title">
            <Cpu size={17} color="#22d3ee" />
            End-to-End Smart Lighting Signal Flow
          </div>
          <span className="badge badge-sim">CONCEPT DIAGRAM</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <svg viewBox="0 0 880 120" style={{ width: '100%', minWidth: '640px', height: 'auto' }}>
            {[
              { x: 15, title: 'Mobile App', sub: 'User Tap / Slider', color: '#3b82f6' },
              { x: 190, title: 'Wi-Fi 2.4 GHz', sub: 'HTTP / MQTT JSON', color: '#06b6d4' },
              { x: 365, title: 'ESP32 MCU', sub: 'GPIO 23,22,21,19', color: '#22d3ee' },
              { x: 540, title: 'Relay / PWM', sub: 'Opto-Isolation', color: '#8b5cf6' },
              { x: 715, title: 'Smart Lights', sub: '4 Room Zones', color: '#10b981' },
            ].map((node, i) => (
              <g key={node.title}>
                <rect
                  x={node.x}
                  y="20"
                  width="150"
                  height="78"
                  rx="12"
                  fill="#0b1326"
                  stroke={node.color}
                  strokeWidth="2"
                />
                <text x={node.x + 75} y="53" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700">
                  {node.title}
                </text>
                <text x={node.x + 75} y="73" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                  {node.sub}
                </text>
                {i < 4 && (
                  <path
                    d={`M ${node.x + 154} 59 L ${node.x + 172} 59`}
                    stroke="#38bdf8"
                    strokeWidth="2.5"
                    markerEnd="url(#arrow)"
                  />
                )}
              </g>
            ))}
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#38bdf8" />
              </marker>
            </defs>
          </svg>
        </div>
      </div>

      {/* 14 Concept Cards */}
      <div className="grid-2">
        {filtered.map((topic) => (
          <div key={topic.id} className="card">
            <div className="card-header" style={{ marginBottom: '0.5rem' }}>
              <div className="card-title" style={{ color: '#67e8f9' }}>
                <BookOpen size={16} color="#22d3ee" />
                {topic.title}
              </div>
            </div>

            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#f1f5f9', marginBottom: '0.45rem' }}>
              {topic.summary}
            </div>
            <p style={{ fontSize: '0.81rem', color: '#cbd5e1', lineHeight: 1.55, marginBottom: '0.65rem' }}>
              {topic.explanation}
            </p>

            <div
              style={{
                padding: '0.48rem 0.65rem',
                borderRadius: '8px',
                background: 'rgba(3, 8, 20, 0.85)',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.73rem',
                color: '#22d3ee',
                marginBottom: '0.45rem',
              }}
            >
              Flow: {topic.diagram}
            </div>

            <div style={{ fontSize: '0.77rem', color: '#94a3b8' }}>
              <strong style={{ color: '#34d399' }}>Real-World Example:</strong> {topic.example}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
