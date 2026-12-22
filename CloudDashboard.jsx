import React, { useState } from 'react';
import { Cloud, RefreshCw, Shield, CheckCircle2, Clock } from 'lucide-react';

export default function CloudDashboard({
  rooms,
  metrics,
  esp32Initialized,
  wifiState,
  lastSyncTime,
  lightingHistory,
  integrationMode,
  backendUrl,
  onSyncNow,
}) {
  const [syncStatusMsg, setSyncStatusMsg] = useState(
    integrationMode === 'hardware'
      ? 'Ready for secure backend bridge sync.'
      : 'Simulated Cloud Telemetry active (DEMO MODE).'
  );

  const handleManualSync = async () => {
    onSyncNow?.();
    if (integrationMode === 'hardware' && backendUrl) {
      try {
        const res = await fetch(`${backendUrl.replace(/\/$/, '')}/api/health`);
        if (res.ok) {
          setSyncStatusMsg(`Backend bridge verified at ${new Date().toLocaleTimeString()}.`);
          return;
        }
      } catch {
        setSyncStatusMsg('Backend unreachable — displaying local simulated cloud state.');
        return;
      }
    }
    setSyncStatusMsg(`Simulated cloud snapshot synchronized at ${new Date().toLocaleTimeString()}.`);
  };

  const cloudOnline = esp32Initialized && wifiState === 'connected';

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Cloud Monitoring Dashboard</h1>
          <p className="section-desc">
            Remote IoT state synchronization, room telemetry, and timestamped lighting activity history.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span className="badge badge-sim">
            {integrationMode === 'hardware' ? 'BACKEND BRIDGE MODE' : 'SIMULATED CLOUD DATA (DEMO)'}
          </span>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleManualSync}>
            <RefreshCw size={14} /> Sync Cloud State
          </button>
        </div>
      </div>

      <div className="banner-notice" style={{ marginBottom: '1rem' }}>
        <Shield size={18} color="#22d3ee" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Zero-Secret Architecture:</strong> Demo mode runs completely client-side with clearly labeled simulated cloud telemetry. Optional real hardware integration communicates with your Node.js backend via <code>{backendUrl || 'http://localhost:4000'}</code> — API keys and broker credentials stay strictly on the server via <code>.env</code>.
        </div>
      </div>

      {/* Top Cloud KPIs */}
      <div className="grid-4" style={{ marginBottom: '1rem' }}>
        <div className="card">
          <div className="stat-label">Cloud Connectivity</div>
          <div className="stat-value" style={{ fontSize: '1.2rem', color: cloudOnline ? '#34d399' : '#fbbf24' }}>
            {cloudOnline ? 'CONNECTED' : 'STANDBY'}
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8', marginTop: '0.2rem' }}>
            {integrationMode === 'hardware' ? 'REST / MQTT Bridge' : 'Simulated Broker'}
          </div>
        </div>

        <div className="card">
          <div className="stat-label">ESP32 Device Status</div>
          <div className="stat-value" style={{ fontSize: '1.2rem', color: esp32Initialized ? '#22d3ee' : '#94a3b8' }}>
            {esp32Initialized ? 'ONLINE' : 'OFFLINE'}
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8', marginTop: '0.2rem' }}>
            Device ID: ESP32-LIGHT-01
          </div>
        </div>

        <div className="card">
          <div className="stat-label">Active Lights Synced</div>
          <div className="stat-value">
            {metrics.activeLights} / {metrics.totalLights}
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8', marginTop: '0.2rem' }}>
            Live Power: {metrics.currentPowerWatts} W
          </div>
        </div>

        <div className="card">
          <div className="stat-label">Last Synchronization</div>
          <div className="stat-value" style={{ fontSize: '1.15rem', fontFamily: 'var(--font-mono)' }}>
            {lastSyncTime || '--:--:--'}
          </div>
          <div style={{ fontSize: '0.73rem', color: '#34d399', marginTop: '0.2rem' }}>
            {syncStatusMsg}
          </div>
        </div>
      </div>

      {/* Room Cloud State + Activity History */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Cloud size={17} color="#22d3ee" />
              Cloud Room-Wise Light Telemetry
            </div>
            <span className="badge badge-sim">SIMULATED</span>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>GPIO</th>
                  <th>Status</th>
                  <th>PWM</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room.id}>
                    <td style={{ fontWeight: 600 }}>{room.name}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>{room.gpio}</td>
                    <td>
                      <span className={`pill ${room.isOn ? 'pill-online' : ''}`}>
                        {room.isOn ? 'ON' : 'OFF'}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: '#22d3ee' }}>
                      {room.isOn ? `${room.brightness}%` : '0%'}
                    </td>
                    <td style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                      {room.lastChanged || 'Initial'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Clock size={17} color="#22d3ee" />
              Cloud Device Activity & Lighting History
            </div>
          </div>

          {lightingHistory.length === 0 ? (
            <div style={{ color: '#64748b', fontSize: '0.84rem', padding: '1rem 0' }}>
              No cloud state events yet. Toggle lights from the Mobile App or Dashboard to stream lighting history.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', maxHeight: '300px', overflowY: 'auto' }}>
              {lightingHistory.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '0.5rem 0.65rem',
                    borderRadius: '8px',
                    background: 'rgba(9, 15, 31, 0.85)',
                    border: '1px solid rgba(51, 65, 85, 0.5)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.78rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <CheckCircle2 size={14} color="#34d399" />
                    <span>{item.action}</span>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <span className="badge badge-sim" style={{ marginRight: '0.4rem' }}>
                      {item.source}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.71rem', color: '#64748b' }}>
                      {item.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
