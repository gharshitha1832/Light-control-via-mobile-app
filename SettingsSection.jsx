import React from 'react';
import { Settings, Cpu, Wifi, Zap, Cloud, ShieldCheck } from 'lucide-react';

export default function SettingsSection({
  esp32DeviceId,
  setEsp32DeviceId,
  ssid,
  setSsid,
  rooms,
  onUpdateRoomConfig,
  onSetRoomCount,
  operatingMode,
  onChangeMode,
  tariffPerKwh,
  setTariffPerKwh,
  integrationMode,
  setIntegrationMode,
  backendUrl,
  setBackendUrl,
}) {
  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Laboratory & Hardware Settings</h1>
          <p className="section-desc">
            Configure ESP32 device ID, Wi-Fi demo SSID, room count & names, energy tariff, and Demo vs Real Hardware mode.
          </p>
        </div>
      </div>

      <div className="grid-2">
        {/* Integration Mode */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Cloud size={17} color="#22d3ee" />
              Execution Mode (Demo vs Real Hardware)
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.8rem' }}>
            <button
              type="button"
              className={`btn ${integrationMode === 'demo' ? 'btn-primary' : 'btn-outline'}`}
              style={{ flex: 1 }}
              onClick={() => setIntegrationMode('demo')}
            >
              DEMO MODE (Simulated)
            </button>
            <button
              type="button"
              className={`btn ${integrationMode === 'hardware' ? 'btn-primary' : 'btn-outline'}`}
              style={{ flex: 1 }}
              onClick={() => setIntegrationMode('hardware')}
            >
              REAL HARDWARE BRIDGE
            </button>
          </div>

          <div style={{ marginBottom: '0.75rem' }}>
            <label className="label">Backend Bridge URL (Optional Real Hardware Mode)</label>
            <input
              className="input"
              value={backendUrl}
              onChange={(e) => setBackendUrl(e.target.value)}
              placeholder="http://localhost:4000"
            />
          </div>

          <div className="banner-notice">
            <ShieldCheck size={16} color="#22d3ee" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '0.76rem' }}>
              No API keys, Wi-Fi passwords, or secret tokens are stored in frontend settings. Configure broker/device secrets strictly in <code>backend/.env</code> and <code>firmware/esp32_smart_lighting.ino</code>.
            </div>
          </div>
        </div>

        {/* ESP32 & Wi-Fi Config */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Cpu size={17} color="#22d3ee" />
              ESP32 & Wi-Fi Configuration
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div>
              <label className="label">ESP32 Device Identifier</label>
              <input
                className="input"
                value={esp32DeviceId}
                onChange={(e) => setEsp32DeviceId(e.target.value)}
              />
            </div>

            <div>
              <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Wifi size={13} /> Demonstration Wi-Fi SSID (No password stored)
              </label>
              <input
                className="input"
                value={ssid}
                onChange={(e) => setSsid(e.target.value)}
              />
            </div>

            <div className="grid-2">
              <div>
                <label className="label">Active Light Channels (1–4)</label>
                <select
                  className="select"
                  value={rooms.length}
                  onChange={(e) => onSetRoomCount(Number(e.target.value))}
                >
                  <option value={1}>1 Light Channel</option>
                  <option value={2}>2 Light Channels</option>
                  <option value={3}>3 Light Channels</option>
                  <option value={4}>4 Light Channels (Full)</option>
                </select>
              </div>
              <div>
                <label className="label">Default Automation Mode</label>
                <select
                  className="select"
                  value={operatingMode}
                  onChange={(e) => onChangeMode(e.target.value)}
                >
                  <option value="manual">Manual Control</option>
                  <option value="automatic">Automatic Scheduling</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Room Names & Wattage */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Settings size={17} color="#22d3ee" />
              Room Names & Sample LED Wattage
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {rooms.map((room) => (
              <div
                key={room.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 95px 95px',
                  gap: '0.5rem',
                  alignItems: 'center',
                }}
              >
                <input
                  className="input"
                  value={room.name}
                  onChange={(e) => onUpdateRoomConfig(room.id, { name: e.target.value })}
                />
                <input
                  type="number"
                  min="1"
                  max="200"
                  className="input"
                  value={room.wattage}
                  onChange={(e) =>
                    onUpdateRoomConfig(room.id, {
                      wattage: Math.max(1, Number(e.target.value) || 10),
                    })
                  }
                  title="Rated Wattage (W)"
                />
                <input
                  type="number"
                  min="0"
                  max="100"
                  className="input"
                  value={room.brightness}
                  onChange={(e) =>
                    onUpdateRoomConfig(room.id, {
                      brightness: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                    })
                  }
                  title="Default Brightness %"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Energy Calculation Settings */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Zap size={17} color="#34d399" />
              Energy Calculation Settings (Simulated)
            </div>
          </div>

          <div>
            <label className="label">Electricity Tariff ($ per kWh)</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              max="2"
              className="input"
              value={tariffPerKwh}
              onChange={(e) => setTariffPerKwh(Math.max(0.01, Number(e.target.value) || 0.12))}
            />
            <p style={{ fontSize: '0.77rem', color: '#94a3b8', marginTop: '0.5rem' }}>
              Used to compute estimated electricity cost from active virtual LED wattage and PWM brightness duty cycles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
