import React from 'react';
import {
  LayoutDashboard,
  Lightbulb,
  Wifi,
  Zap,
  Cloud,
  Power,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import MobileAppPreview from './MobileAppPreview';

export default function SmartHomeDashboard({
  rooms,
  selectedRoomId,
  onSelectRoom,
  metrics,
  esp32Initialized,
  wifiState,
  ssid,
  signalDbm,
  operatingMode,
  onChangeMode,
  onToggleRoom,
  onChangeBrightness,
  onAllLights,
  schedules,
  onToggleSchedule,
  onApplyPreset,
  timers,
  onAddTimer,
  onCancelTimer,
  lastSyncTime,
  onNavigate,
}) {
  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Smart Home Control Dashboard</h1>
          <p className="section-desc">
            Unified smart-home overview synchronized with the Mobile Application, ESP32 virtual bench, and Cloud Telemetry.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onAllLights(true, 'Dashboard')}>
            <Power size={14} /> All ON
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onAllLights(false, 'Dashboard')}>
            <Power size={14} /> All OFF
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-4" style={{ marginBottom: '1rem' }}>
        <div className="card">
          <div className="stat-label">Active Smart Lights</div>
          <div className="stat-value">
            {metrics.activeLights} / {metrics.totalLights}
          </div>
          <div style={{ fontSize: '0.74rem', color: '#22d3ee', marginTop: '0.2rem' }}>
            {metrics.inactiveLights} rooms currently OFF
          </div>
        </div>

        <div className="card">
          <div className="stat-label">Estimated Live Power</div>
          <div className="stat-value" style={{ color: '#34d399' }}>
            {metrics.currentPowerWatts} W
          </div>
          <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '0.2rem' }}>
            Session: {metrics.totalEnergyWh} Wh (Sim)
          </div>
        </div>

        <div className="card">
          <div className="stat-label">Wi-Fi & ESP32 Link</div>
          <div className="stat-value" style={{ fontSize: '1.2rem', color: wifiState === 'connected' ? '#22d3ee' : '#fbbf24' }}>
            {wifiState === 'connected' ? `Connected (${signalDbm} dBm)` : wifiState.toUpperCase()}
          </div>
          <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '0.2rem' }}>
            SSID: {ssid}
          </div>
        </div>

        <div className="card">
          <div className="stat-label">Cloud Sync & Mode</div>
          <div className="stat-value" style={{ fontSize: '1.2rem', textTransform: 'uppercase' }}>
            {operatingMode}
          </div>
          <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '0.2rem' }}>
            Last Sync: {lastSyncTime || 'Ready'}
          </div>
        </div>
      </div>

      {/* Main Split: Room Controls & Quick Scenes + Mobile App Live Mirror */}
      <div className="dashboard-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <LayoutDashboard size={17} color="#22d3ee" />
                Room Lighting Tiles
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('virtual-lab')}>
                Open Hardware Bench <ArrowRight size={13} />
              </button>
            </div>

            <div className="grid-2">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  style={{
                    padding: '0.85rem',
                    borderRadius: '12px',
                    background: room.isOn
                      ? `linear-gradient(135deg, ${room.colorHex}1c, rgba(9, 15, 31, 0.92))`
                      : 'rgba(9, 15, 31, 0.85)',
                    border: room.isOn
                      ? `1px solid ${room.colorHex}66`
                      : '1px solid rgba(51, 65, 85, 0.55)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Lightbulb
                        size={19}
                        color={room.isOn ? room.colorHex : '#64748b'}
                        fill={room.isOn ? room.colorHex : 'none'}
                      />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{room.name}</div>
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                          GPIO {room.gpio} • {room.wattage}W max
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`switch ${room.isOn ? 'on' : ''}`}
                      onClick={() => onToggleRoom(room.id, null, 'Dashboard')}
                    >
                      <span className="switch-knob" />
                    </button>
                  </div>

                  <div style={{ marginTop: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={room.brightness}
                      onChange={(e) => onChangeBrightness(room.id, Number(e.target.value), 'Dashboard')}
                      className="slider"
                    />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: '#22d3ee', width: '38px' }}>
                      {room.brightness}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <Sparkles size={17} color="#22d3ee" />
                Quick Automation Scenes & Lab Shortcuts
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onApplyPreset('morning')}>
                Morning Mode
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onApplyPreset('evening')}>
                Evening Mode
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onApplyPreset('night')}>
                Night Mode
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onApplyPreset('away')}>
                Away Mode
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('energy')}>
                <Zap size={14} /> Energy Charts
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('cloud')}>
                <Cloud size={14} /> Cloud Sync
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('wifi')}>
                <Wifi size={14} /> Wi-Fi Panel
              </button>
            </div>
          </div>
        </div>

        {/* Synchronized Mobile App */}
        <div>
          <MobileAppPreview
            rooms={rooms}
            selectedRoomId={selectedRoomId}
            onSelectRoom={onSelectRoom}
            wifiState={wifiState}
            ssid={ssid}
            esp32Initialized={esp32Initialized}
            operatingMode={operatingMode}
            onChangeMode={onChangeMode}
            onToggleRoom={onToggleRoom}
            onChangeBrightness={onChangeBrightness}
            onAllLights={onAllLights}
            schedules={schedules}
            onToggleSchedule={onToggleSchedule}
            onApplyPreset={onApplyPreset}
            timers={timers}
            onAddTimer={onAddTimer}
            onCancelTimer={onCancelTimer}
            metrics={metrics}
          />
        </div>
      </div>
    </div>
  );
}
