import React from 'react';
import { Lightbulb } from 'lucide-react';

export default function SmartLight({
  room,
  wiresConnected,
  esp32Initialized,
  onToggle,
  onSelectComponent,
}) {
  const active = wiresConnected && esp32Initialized && room.isOn && room.brightness > 0;
  const intensity = active ? Math.max(0.18, room.brightness / 100) : 0;
  const wattsNow = room.isOn ? ((room.wattage * room.brightness) / 100).toFixed(1) : '0.0';

  return (
    <div
      onClick={() => onSelectComponent?.('leds')}
      style={{
        borderRadius: '12px',
        padding: '0.7rem',
        background: active
          ? `radial-gradient(circle at 50% 25%, ${room.colorHex}26, rgba(9, 15, 31, 0.92))`
          : 'rgba(9, 15, 31, 0.85)',
        border: active
          ? `1px solid ${room.colorHex}88`
          : '1px solid rgba(51, 65, 85, 0.6)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.4rem',
        transition: 'all 0.25s ease',
        cursor: 'pointer',
      }}
    >
      <div
        className="glow-bulb"
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          background: active ? `${room.colorHex}33` : 'rgba(30, 41, 59, 0.65)',
          border: active ? `2px solid ${room.colorHex}` : '1px solid #334155',
          boxShadow: active
            ? `0 0 ${14 + room.brightness * 0.26}px ${room.colorHex}`
            : 'none',
          opacity: active ? 0.45 + intensity * 0.55 : 0.7,
        }}
      >
        <Lightbulb
          size={24}
          color={active ? room.colorHex : '#64748b'}
          fill={active ? room.colorHex : 'none'}
        />
      </div>

      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f1f5f9' }}>{room.name}</div>
        <div style={{ fontSize: '0.67rem', fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>
          GPIO {room.gpio} • 220Ω
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', width: '100%', justifyContent: 'center' }}>
        <span
          className="badge"
          style={{
            background: active ? 'rgba(16, 185, 129, 0.16)' : 'rgba(51, 65, 85, 0.45)',
            color: active ? '#34d399' : '#94a3b8',
            border: active ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(71, 85, 105, 0.5)',
          }}
        >
          {active ? `ON ${room.brightness}%` : 'OFF'}
        </span>
        <span style={{ fontSize: '0.67rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
          {wattsNow}W
        </span>
      </div>

      {onToggle && (
        <button
          type="button"
          className={`btn btn-sm ${room.isOn ? 'btn-primary' : 'btn-outline'}`}
          style={{ width: '100%', marginTop: '0.15rem', padding: '0.28rem 0.5rem', fontSize: '0.7rem' }}
          onClick={(e) => {
            e.stopPropagation();
            onToggle(room.id);
          }}
        >
          {room.isOn ? 'Switch OFF' : 'Switch ON'}
        </button>
      )}
    </div>
  );
}
