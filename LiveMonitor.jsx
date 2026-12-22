import React from 'react';
import { Activity, Cpu, Wifi, Lightbulb } from 'lucide-react';

export default function LiveMonitor({
  rooms,
  metrics,
  esp32Initialized,
  wifiState,
  ssid,
  operatingMode,
  latestAction,
}) {
  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Live Light Telemetry Monitor</h1>
          <p className="section-desc">
            Real-time snapshot of ESP32, Wi-Fi, active/inactive light counts, PWM brightness, and room states.
          </p>
        </div>
        <span className="pill pill-online">
          <span className="dot dot-pulse" />
          LIVE STATE SYNC
        </span>
      </div>

      <div className="grid-4" style={{ marginBottom: '1rem' }}>
        <div className="card">
          <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Cpu size={14} color="#22d3ee" /> ESP32 Status
          </div>
          <div className="stat-value" style={{ fontSize: '1.2rem', color: esp32Initialized ? '#34d399' : '#fbbf24' }}>
            {esp32Initialized ? 'INITIALIZED' : 'STANDBY'}
          </div>
        </div>

        <div className="card">
          <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Wifi size={14} color="#22d3ee" /> Wi-Fi Status
          </div>
          <div className="stat-value" style={{ fontSize: '1.2rem', color: wifiState === 'connected' ? '#22d3ee' : '#94a3b8' }}>
            {wifiState.toUpperCase()}
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>SSID: {ssid}</div>
        </div>

        <div className="card">
          <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Lightbulb size={14} color="#fbbf24" /> Lights (Active / Inactive)
          </div>
          <div className="stat-value" style={{ fontSize: '1.25rem' }}>
            {metrics.activeLights} ON / {metrics.inactiveLights} OFF
          </div>
          <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>Total Lights: {metrics.totalLights}</div>
        </div>

        <div className="card">
          <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Activity size={14} color="#a78bfa" /> Brightness & Mode
          </div>
          <div className="stat-value" style={{ fontSize: '1.25rem' }}>
            {metrics.avgBrightness}% AVG
          </div>
          <div style={{ fontSize: '0.73rem', color: '#22d3ee', textTransform: 'uppercase' }}>
            Mode: {operatingMode}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="stat-label">Latest Control Action</div>
        <div style={{ fontSize: '0.98rem', fontWeight: 700, color: '#f8fafc', marginTop: '0.25rem' }}>
          {latestAction}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Room-Wise Live Light Status</div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Room Name</th>
                <th>ESP32 Pin</th>
                <th>State</th>
                <th>Brightness (PWM)</th>
                <th>Live Power</th>
                <th>Last Change</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room.id}>
                  <td style={{ fontWeight: 700 }}>{room.name}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: '#22d3ee' }}>GPIO {room.gpio}</td>
                  <td>
                    <span className={`pill ${room.isOn ? 'pill-online' : ''}`}>
                      {room.isOn ? 'ON' : 'OFF'}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{room.isOn ? `${room.brightness}%` : '0%'}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>
                    {room.isOn ? `${((room.wattage * room.brightness) / 100).toFixed(1)} W` : '0.0 W'}
                  </td>
                  <td style={{ color: '#94a3b8' }}>{room.lastChanged || 'Not changed yet'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
