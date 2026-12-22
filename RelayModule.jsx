import React from 'react';

export default function RelayModule({
  rooms,
  esp32Initialized,
  wiresConnected,
  selected,
  onSelect,
}) {
  return (
    <div
      onClick={() => onSelect?.('relay')}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect?.('relay')}
      style={{
        cursor: 'pointer',
        background: 'linear-gradient(180deg, #0b1930 0%, #071020 100%)',
        border: selected ? '2px solid #22d3ee' : '1px solid rgba(59, 130, 246, 0.35)',
        borderRadius: '14px',
        padding: '0.85rem',
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.4)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem' }}>
        <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#93c5fd', fontFamily: 'var(--font-mono)' }}>
          4-CH 5V RELAY MODULE
        </span>
        <span className="badge badge-sim">OPTO-ISOLATED</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem' }}>
        {rooms.map((room, idx) => {
          const energized = wiresConnected && esp32Initialized && room.isOn;
          return (
            <div
              key={room.id}
              style={{
                padding: '0.48rem',
                borderRadius: '9px',
                background: energized ? 'rgba(16, 185, 129, 0.14)' : 'rgba(15, 23, 42, 0.78)',
                border: energized
                  ? '1px solid rgba(16, 185, 129, 0.5)'
                  : '1px solid rgba(51, 65, 85, 0.6)',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 700, color: '#e2e8f0' }}>
                  CH{idx + 1} (IN{idx + 1})
                </span>
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: energized ? '#34d399' : '#334155',
                    boxShadow: energized ? '0 0 8px #34d399' : 'none',
                  }}
                />
              </div>
              <div style={{ fontSize: '0.66rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                GPIO {room.gpio} → {room.name}
              </div>
              <div
                style={{
                  fontSize: '0.64rem',
                  fontFamily: 'var(--font-mono)',
                  color: energized ? '#34d399' : '#64748b',
                  marginTop: '0.15rem',
                }}
              >
                {energized ? 'CONTACT: CLOSED (NO)' : 'CONTACT: OPEN'}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: '0.55rem',
          fontSize: '0.67rem',
          color: '#94a3b8',
          fontFamily: 'var(--font-mono)',
          textAlign: 'center',
        }}
      >
        VCC: 5V • GND: Common • Low-Voltage LED Load Demo
      </div>
    </div>
  );
}
