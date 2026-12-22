import React from 'react';
import {
  Wifi,
  BatteryCharging,
  Info,
  ShieldCheck,
  ArrowRight,
  Cpu,
  AlertTriangle,
} from 'lucide-react';
import ComponentSidebar from './ComponentSidebar';
import ESP32Board from './ESP32Board';
import RelayModule from './RelayModule';
import SmartLight from './SmartLight';
import MobileAppPreview from './MobileAppPreview';
import { HARDWARE_COMPONENTS } from '../data/labData';

export default function LabWorkspace({
  placedComponents,
  onTogglePlaceComponent,
  onPlaceAll,
  wiresConnected,
  onConnectWires,
  selectedComponent,
  onSelectComponent,
  esp32Initialized,
  isExperimentRunning,
  wifiState,
  ssid,
  signalDbm,
  rooms,
  selectedRoomId,
  onSelectRoom,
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
  metrics,
}) {
  const inspected = HARDWARE_COMPONENTS[selectedComponent] || HARDWARE_COMPONENTS.esp32;

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Virtual Hardware Laboratory</h1>
          <p className="section-desc">
            Interactive ESP32 Smart Lighting Bench — control lights via the Mobile App preview and observe synchronized GPIO, Relay, and LED responses.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="badge badge-sim">LOW-VOLTAGE LED DEMO (SAFE)</span>
          <span className="badge badge-hw">ESP32 DEVKIT V1</span>
        </div>
      </div>

      {!isExperimentRunning && (
        <div className="banner-notice banner-warn" style={{ marginBottom: '1rem' }}>
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Simulation in Standby:</strong> Click <strong>START EXPERIMENT</strong> in the top bar to boot the ESP32 firmware, activate Wi-Fi communication, and energize virtual GPIO outputs. (You can still assemble components and toggle switches anytime.)
          </div>
        </div>
      )}

      <div className="lab-grid">
        {/* Left: Hardware Palette */}
        <ComponentSidebar
          placedComponents={placedComponents}
          onTogglePlaceComponent={onTogglePlaceComponent}
          wiresConnected={wiresConnected}
          onConnectWires={onConnectWires}
          selectedComponent={selectedComponent}
          onSelectComponent={onSelectComponent}
          onPlaceAll={onPlaceAll}
        />

        {/* Center: Virtual Electronics Workbench + Component Inspector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="card-header">
              <div className="card-title">
                <Cpu size={17} color="#22d3ee" />
                Virtual Breadboard & Hardware Bench
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span className={`pill ${wiresConnected ? 'pill-online' : 'pill-warn'}`}>
                  Wiring: {wiresConnected ? 'Connected' : 'Pending'}
                </span>
              </div>
            </div>

            {/* Signal Flow Strip */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                padding: '0.55rem 0.8rem',
                borderRadius: '10px',
                background: 'rgba(3, 8, 20, 0.85)',
                border: '1px solid rgba(56, 189, 248, 0.18)',
                marginBottom: '0.9rem',
                fontSize: '0.75rem',
              }}
            >
              <div
                onClick={() => onSelectComponent('wifi')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}
              >
                <Wifi size={15} color={wifiState === 'connected' ? '#22d3ee' : '#64748b'} />
                <span>
                  Wi-Fi ({ssid}):{' '}
                  <strong style={{ color: wifiState === 'connected' ? '#34d399' : '#94a3b8' }}>
                    {wifiState === 'connected' ? `${signalDbm} dBm` : wifiState}
                  </strong>
                </span>
              </div>

              <ArrowRight size={14} color="#64748b" />

              <div
                onClick={() => onSelectComponent('power')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}
              >
                <BatteryCharging size={15} color={esp32Initialized ? '#34d399' : '#64748b'} />
                <span>
                  5V Regulated PSU:{' '}
                  <strong style={{ color: esp32Initialized ? '#34d399' : '#94a3b8' }}>
                    {esp32Initialized ? '5.0V / 3.3V Active' : 'Standby'}
                  </strong>
                </span>
              </div>
            </div>

            {/* Main Hardware Grid */}
            <div className="grid-2" style={{ alignItems: 'stretch' }}>
              {placedComponents.esp32 ? (
                <ESP32Board
                  esp32Initialized={esp32Initialized}
                  wifiState={wifiState}
                  rooms={rooms}
                  wiresConnected={wiresConnected}
                  selected={selectedComponent === 'esp32'}
                  onSelect={onSelectComponent}
                />
              ) : (
                <div
                  className="card"
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    borderStyle: 'dashed',
                    minHeight: '240px',
                    textAlign: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#94a3b8' }}>
                      ESP32 Not Placed
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: '0.5rem' }}
                      onClick={() => onTogglePlaceComponent('esp32')}
                    >
                      + Add ESP32 DevKit
                    </button>
                  </div>
                </div>
              )}

              {placedComponents.relay ? (
                <RelayModule
                  rooms={rooms}
                  esp32Initialized={esp32Initialized}
                  wiresConnected={wiresConnected}
                  selected={selectedComponent === 'relay'}
                  onSelect={onSelectComponent}
                />
              ) : (
                <div
                  className="card"
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    borderStyle: 'dashed',
                    minHeight: '240px',
                    textAlign: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#94a3b8' }}>
                      Relay Module Not Placed
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: '0.5rem' }}
                      onClick={() => onTogglePlaceComponent('relay')}
                    >
                      + Add 4-Ch Relay Module
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Virtual Breadboard + LED Light Units */}
            <div
              onClick={() => onSelectComponent('breadboard')}
              style={{
                marginTop: '1rem',
                padding: '0.9rem',
                borderRadius: '14px',
                background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.9), rgba(6, 11, 24, 0.95))',
                border:
                  selectedComponent === 'breadboard'
                    ? '2px solid #22d3ee'
                    : '1px solid rgba(56, 189, 248, 0.2)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.7rem',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontSize: '0.76rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: '#67e8f9' }}>
                  SOLDERLESS BREADBOARD — LOW-VOLTAGE SMART LED ARRAY (220Ω + COMMON GND)
                </span>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                  {wiresConnected
                    ? 'Jumper Wires: GPIO 23, 22, 21, 19 → LEDs → GND'
                    : 'Wires disconnected — click "Connect Circuit Wires"'}
                </span>
              </div>

              {/* Power Rails Visual */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '0.75rem' }}>
                <div style={{ height: '3px', background: 'linear-gradient(90deg, #ef4444, #f87171)', borderRadius: '99px', opacity: 0.7 }} />
                <div style={{ height: '3px', background: 'linear-gradient(90deg, #3b82f6, #22d3ee)', borderRadius: '99px', opacity: 0.7 }} />
              </div>

              {placedComponents.leds ? (
                <div className="grid-4">
                  {rooms.map((room) => (
                    <SmartLight
                      key={room.id}
                      room={room}
                      wiresConnected={wiresConnected}
                      esp32Initialized={esp32Initialized}
                      onToggle={(id) => onToggleRoom(id, null, 'Virtual Bench')}
                      onSelectComponent={onSelectComponent}
                    />
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '1.25rem' }}>
                  <div style={{ fontSize: '0.84rem', color: '#94a3b8' }}>LED Units Not Added</div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ marginTop: '0.5rem' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onTogglePlaceComponent('leds');
                    }}
                  >
                    + Add 4 Smart LED Units
                  </button>
                </div>
              )}
            </div>

            <div className="banner-notice" style={{ marginTop: '0.85rem' }}>
              <ShieldCheck size={17} color="#22d3ee" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ fontSize: '0.77rem' }}>
                <strong>Safe Engineering Demo:</strong> Virtual circuit uses low-voltage DC LED units with 220Ω current-limiting resistors and opto-isolated relay logic. Real mains AC wiring must only be performed with certified isolation enclosures.
              </div>
            </div>
          </div>

          {/* Component Inspector Card */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <Info size={17} color="#22d3ee" />
                Component Inspector: {inspected.name}
              </div>
              <span className="badge badge-sim">{inspected.category}</span>
            </div>

            <div className="grid-2">
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#22d3ee', marginBottom: '0.2rem' }}>
                  Description & Purpose
                </div>
                <p style={{ fontSize: '0.82rem', color: '#cbd5e1', marginBottom: '0.6rem' }}>
                  {inspected.description}
                </p>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.6rem' }}>
                  <strong>Purpose:</strong> {inspected.purpose}
                </p>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                  <strong>Working Principle:</strong> {inspected.workingPrinciple}
                </p>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#22d3ee', marginBottom: '0.3rem' }}>
                  Connection Details
                </div>
                <ul style={{ paddingLeft: '1.1rem', fontSize: '0.78rem', color: '#cbd5e1', marginBottom: '0.7rem' }}>
                  {inspected.connections.map((c) => (
                    <li key={c} style={{ marginBottom: '0.2rem', fontFamily: 'var(--font-mono)' }}>
                      {c}
                    </li>
                  ))}
                </ul>

                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#22d3ee', marginBottom: '0.3rem' }}>
                  Technical Specifications
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                  {inspected.specs.map((sp) => (
                    <div
                      key={sp.label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.76rem',
                        padding: '0.28rem 0.5rem',
                        borderRadius: '6px',
                        background: 'rgba(15, 23, 42, 0.7)',
                      }}
                    >
                      <span style={{ color: '#94a3b8' }}>{sp.label}</span>
                      <span style={{ color: '#f1f5f9', fontWeight: 600 }}>{sp.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Synchronized Mobile App Preview */}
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
