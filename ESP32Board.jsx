import React from 'react';
import { Wifi, Cpu } from 'lucide-react';

export default function ESP32Board({
  esp32Initialized,
  wifiState,
  rooms,
  wiresConnected,
  selected,
  onSelect,
}) {
  const gpioPins = [
    { gpio: 23, room: rooms[0], side: 'GPIO23' },
    { gpio: 22, room: rooms[1], side: 'GPIO22' },
    { gpio: 21, room: rooms[2], side: 'GPIO21' },
    { gpio: 19, room: rooms[3], side: 'GPIO19' },
  ];

  return (
    <div
      onClick={() => onSelect?.('esp32')}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect?.('esp32')}
      style={{
        cursor: 'pointer',
        background: 'linear-gradient(180deg, #0e172a 0%, #070d1c 100%)',
        border: selected ? '2px solid #22d3ee' : '1px solid rgba(56, 189, 248, 0.35)',
        borderRadius: '14px',
        padding: '0.85rem',
        position: 'relative',
        boxShadow: esp32Initialized
          ? '0 0 24px rgba(6, 182, 212, 0.22)'
          : '0 8px 20px rgba(0, 0, 0, 0.45)',
        transition: 'all 0.2s ease',
      }}
    >
      {/* PCB Antenna Strip */}
      <div
        style={{
          height: '20px',
          borderRadius: '6px',
          background: 'repeating-linear-gradient(90deg, #1e293b 0px, #1e293b 6px, #d97706 6px, #d97706 9px)',
          border: '1px solid rgba(251, 191, 36, 0.35)',
          marginBottom: '0.55rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 0.5rem',
        }}
      >
        <span style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: '#fef3c7', fontWeight: 700 }}>
          2.4 GHz PCB ANTENNA
        </span>
        <Wifi size={12} color={wifiState === 'connected' ? '#22d3ee' : '#64748b'} />
      </div>

      {/* Metal RF Shield */}
      <div
        style={{
          background: 'linear-gradient(135deg, #334155, #1e293b)',
          border: '1px solid #64748b',
          borderRadius: '8px',
          padding: '0.55rem',
          textAlign: 'center',
          marginBottom: '0.65rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
          <Cpu size={14} color="#38bdf8" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: '#f1f5f9' }}>
            ESP-WROOM-32
          </span>
        </div>
        <div style={{ fontSize: '0.65rem', color: '#94a3b8', marginTop: '0.15rem' }}>
          Dual-Core 240MHz • Wi-Fi + PWM
        </div>
      </div>

      {/* Onboard Status LEDs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.68rem', color: '#cbd5e1' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: esp32Initialized ? '#ef4444' : '#475569',
              boxShadow: esp32Initialized ? '0 0 8px #ef4444' : 'none',
            }}
          />
          PWR
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.68rem', color: '#cbd5e1' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: wifiState === 'connected' ? '#22d3ee' : wifiState === 'connecting' ? '#fbbf24' : '#475569',
              boxShadow: wifiState === 'connected' ? '0 0 9px #22d3ee' : 'none',
            }}
          />
          TX/WIFI
        </div>
      </div>

      {/* GPIO Header Pins */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
        {gpioPins.map((pin) => {
          const active = wiresConnected && esp32Initialized && pin.room?.isOn;
          const brightness = pin.room?.brightness ?? 0;
          return (
            <div
              key={pin.gpio}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.26rem 0.45rem',
                borderRadius: '6px',
                background: active ? 'rgba(6, 182, 212, 0.16)' : 'rgba(15, 23, 42, 0.7)',
                border: active ? '1px solid rgba(34, 211, 238, 0.45)' : '1px solid rgba(51, 65, 85, 0.5)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.69rem',
              }}
            >
              <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{pin.side}</span>
              <span style={{ color: active ? '#22d3ee' : '#64748b' }}>
                {!wiresConnected
                  ? 'NC'
                  : active
                  ? `PWM ${brightness}%`
                  : 'LOW (0V)'}
              </span>
            </div>
          );
        })}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.26rem 0.45rem',
            borderRadius: '6px',
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid rgba(51, 65, 85, 0.5)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.69rem',
          }}
        >
          <span style={{ color: '#94a3b8' }}>GND / VIN</span>
          <span style={{ color: esp32Initialized ? '#34d399' : '#64748b' }}>
            {esp32Initialized ? '0V / 5.0V' : 'OFF'}
          </span>
        </div>
      </div>

      {/* Micro-USB / USB-C Port */}
      <div
        style={{
          marginTop: '0.65rem',
          height: '12px',
          width: '48px',
          marginInline: 'auto',
          borderRadius: '3px',
          background: '#64748b',
          border: '1px solid #94a3b8',
        }}
        title="5V USB Power & Serial Port"
      />
    </div>
  );
}
