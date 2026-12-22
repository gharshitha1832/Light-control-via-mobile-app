import React, { useState } from 'react';
import { Wifi, WifiOff, Signal, ShieldCheck, Radio } from 'lucide-react';

export default function WifiDashboard({
  ssid,
  setSsid,
  wifiState,
  signalDbm,
  signalBars,
  signalQuality,
  ipAddress,
  statusMessage,
  onConnect,
  onDisconnect,
  integrationMode,
}) {
  const [inputSsid, setInputSsid] = useState(ssid);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSsid(inputSsid.trim() || 'SmartLab_2.4GHz');
    onConnect(inputSsid.trim() || 'SmartLab_2.4GHz');
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Wi-Fi Connectivity Simulation</h1>
          <p className="section-desc">
            Configure the ESP32 2.4 GHz demonstration SSID, observe RSSI signal strength, and manage wireless link state.
          </p>
        </div>
        <span className={`pill ${wifiState === 'connected' ? 'pill-online' : wifiState === 'connecting' ? 'pill-warn' : ''}`}>
          {wifiState === 'connected' ? <Wifi size={14} /> : <WifiOff size={14} />}
          {wifiState.toUpperCase()}
        </span>
      </div>

      <div className="banner-notice" style={{ marginBottom: '1rem' }}>
        <ShieldCheck size={18} color="#22d3ee" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Security & Simulation Notice:</strong>{' '}
          {integrationMode === 'hardware'
            ? 'Hardware bridge mode selected — Wi-Fi credentials are configured strictly inside ESP32 firmware or local backend environment, never displayed or logged in this UI.'
            : 'Simulated Wi-Fi connectivity is active because no physical ESP32 is connected. Demonstration SSID only — passwords are never requested, stored, or logged.'}
        </div>
      </div>

      <div className="grid-2">
        {/* Wi-Fi Form & Controls */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Radio size={17} color="#22d3ee" />
              ESP32 Station Configuration
            </div>
            <span className="badge badge-sim">2.4 GHz 802.11n</span>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <label className="label">Demonstration Network SSID</label>
              <input
                className="input"
                value={inputSsid}
                onChange={(e) => setInputSsid(e.target.value)}
                placeholder="Enter demonstration SSID (e.g., SmartLab_2.4GHz)"
              />
            </div>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={wifiState === 'connecting'}
              >
                <Wifi size={15} />
                {wifiState === 'connecting' ? 'Connecting...' : 'Connect Wi-Fi'}
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onDisconnect(false)}
                disabled={wifiState === 'disconnected'}
              >
                <WifiOff size={15} />
                Disconnect
              </button>
            </div>
          </form>

          <div
            style={{
              marginTop: '1rem',
              padding: '0.75rem',
              borderRadius: '10px',
              background: 'rgba(3, 8, 20, 0.85)',
              border: '1px solid rgba(56, 189, 248, 0.16)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: '#cbd5e1',
            }}
          >
            {statusMessage}
          </div>
        </div>

        {/* Signal Telemetry */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Signal size={17} color="#22d3ee" />
              Link Telemetry & Signal Strength
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: '0.9rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: '10px', background: 'rgba(15, 23, 42, 0.7)' }}>
              <div className="stat-label">Active SSID</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#f8fafc', marginTop: '0.2rem' }}>
                {wifiState === 'connected' ? ssid : '--'}
              </div>
            </div>
            <div style={{ padding: '0.75rem', borderRadius: '10px', background: 'rgba(15, 23, 42, 0.7)' }}>
              <div className="stat-label">Assigned Local IP</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: '#22d3ee', marginTop: '0.2rem' }}>
                {ipAddress}
              </div>
            </div>
            <div style={{ padding: '0.75rem', borderRadius: '10px', background: 'rgba(15, 23, 42, 0.7)' }}>
              <div className="stat-label">Signal Strength (RSSI)</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: '#34d399', marginTop: '0.2rem' }}>
                {wifiState === 'connected' ? `${signalDbm} dBm` : '--'}
              </div>
            </div>
            <div style={{ padding: '0.75rem', borderRadius: '10px', background: 'rgba(15, 23, 42, 0.7)' }}>
              <div className="stat-label">Signal Quality</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#f8fafc', marginTop: '0.2rem' }}>
                {signalQuality}
              </div>
            </div>
          </div>

          {/* Signal Bars Visual */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '46px', padding: '0.4rem 0' }}>
            {[1, 2, 3, 4].map((bar) => {
              const active = wifiState === 'connected' && signalBars >= bar;
              return (
                <div
                  key={bar}
                  style={{
                    flex: 1,
                    height: `${bar * 24}%`,
                    borderRadius: '6px',
                    background: active ? 'linear-gradient(180deg, #22d3ee, #2563eb)' : '#1e293b',
                    boxShadow: active ? '0 0 12px rgba(34, 211, 238, 0.4)' : 'none',
                    transition: 'all 0.25s ease',
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
