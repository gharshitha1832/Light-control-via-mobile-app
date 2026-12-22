import React from 'react';
import { Lightbulb, Power, Sliders, Info } from 'lucide-react';

export default function LightControl({
  rooms,
  operatingMode,
  onChangeMode,
  onToggleRoom,
  onChangeBrightness,
  onAllLights,
  metrics,
}) {
  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Smart Light Control & PWM Dimming</h1>
          <p className="section-desc">
            Control individual lights, master all-lights switching, and 0%–100% PWM duty-cycle simulation.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onAllLights(true, 'Light Control')}
          >
            <Power size={15} /> All Lights ON
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onAllLights(false, 'Light Control')}
          >
            <Power size={15} /> All Lights OFF
          </button>
        </div>
      </div>

      {/* Mode & PWM Explanation */}
      <div className="grid-2" style={{ marginBottom: '1rem' }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Sliders size={17} color="#22d3ee" />
              Operating Mode & Master Status
            </div>
            <span className="pill pill-cyan">
              {metrics.activeLights} / {metrics.totalLights} Active
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.75rem' }}>
            <button
              type="button"
              className={`btn ${operatingMode === 'manual' ? 'btn-primary' : 'btn-outline'}`}
              style={{ flex: 1 }}
              onClick={() => onChangeMode('manual')}
            >
              Manual Mode
            </button>
            <button
              type="button"
              className={`btn ${operatingMode === 'automatic' ? 'btn-primary' : 'btn-outline'}`}
              style={{ flex: 1 }}
              onClick={() => onChangeMode('automatic')}
            >
              Automatic Mode
            </button>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            {operatingMode === 'manual'
              ? 'Manual Mode active: Lights respond directly to Mobile App & Dashboard controls.'
              : 'Automatic Mode active: Enabled time schedules and presets automatically update ESP32 outputs.'}
          </p>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Info size={17} color="#22d3ee" />
              PWM Hardware Requirement Note
            </div>
            <span className="badge badge-sim">LEDC 5 kHz • 8-BIT</span>
          </div>
          <p style={{ fontSize: '0.81rem', color: '#cbd5e1', lineHeight: 1.55 }}>
            Brightness sliders simulate ESP32 <code>ledcWrite()</code> PWM duty cycles (0–255). In physical deployments, low-voltage DC LEDs dim directly via PWM + current-limiting resistors, while mains AC fixtures require compatible dimmable LED driver hardware and PWM-capable connections.
          </p>
        </div>
      </div>

      {/* Individual Light Cards */}
      <div className="grid-2">
        {rooms.map((room) => {
          const duty8Bit = Math.round((room.brightness / 100) * 255);
          const pwmWidth = room.isOn ? room.brightness : 0;

          return (
            <div key={room.id} className="card">
              <div className="card-header">
                <div className="card-title">
                  <Lightbulb
                    size={18}
                    color={room.isOn ? room.colorHex : '#64748b'}
                    fill={room.isOn ? room.colorHex : 'none'}
                  />
                  {room.name}
                </div>
                <button
                  type="button"
                  className={`switch ${room.isOn ? 'on' : ''}`}
                  onClick={() => onToggleRoom(room.id, null, 'Light Control')}
                >
                  <span className="switch-knob" />
                </button>
              </div>

              {/* Intensity Visual Bar */}
              <div
                style={{
                  padding: '0.75rem',
                  borderRadius: '10px',
                  background: 'rgba(3, 8, 20, 0.85)',
                  border: '1px solid rgba(56, 189, 248, 0.16)',
                  marginBottom: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '0.4rem' }}>
                  <span style={{ color: '#94a3b8' }}>Light Intensity Visualization</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: '#22d3ee' }}>
                    {room.isOn ? `${room.brightness}% (${duty8Bit}/255)` : '0% (OFF)'}
                  </span>
                </div>
                <div
                  style={{
                    height: '12px',
                    borderRadius: '999px',
                    background: '#0f172a',
                    overflow: 'hidden',
                    border: '1px solid #1e293b',
                  }}
                >
                  <div
                    style={{
                      width: `${pwmWidth}%`,
                      height: '100%',
                      background: `linear-gradient(90deg, #2563eb, ${room.colorHex})`,
                      boxShadow: room.isOn ? `0 0 12px ${room.colorHex}` : 'none',
                      transition: 'width 0.2s ease',
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={room.brightness}
                  onChange={(e) => onChangeBrightness(room.id, Number(e.target.value), 'Light Control')}
                  className="slider"
                />
                <div style={{ display: 'flex', gap: '0.25rem' }}>
                  {[25, 50, 75, 100].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className="btn btn-outline btn-sm"
                      style={{ padding: '0.22rem 0.42rem', fontSize: '0.68rem' }}
                      onClick={() => onChangeBrightness(room.id, val, 'Light Control')}
                    >
                      {val}%
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
