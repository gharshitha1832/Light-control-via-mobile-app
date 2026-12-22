import React from 'react';
import { Cpu, ToggleRight, Lightbulb, Grid, BatteryCharging, Wifi, CheckCircle2, PlusCircle, Cable } from 'lucide-react';
import { HARDWARE_COMPONENTS } from '../data/labData';

const COMPONENT_LIST = [
  { key: 'esp32', icon: Cpu, short: 'ESP32 DevKit V1' },
  { key: 'relay', icon: ToggleRight, short: '4-Ch Relay Module' },
  { key: 'leds', icon: Lightbulb, short: 'Smart LED Array (4x)' },
  { key: 'breadboard', icon: Grid, short: '830-Pt Breadboard' },
  { key: 'power', icon: BatteryCharging, short: '5V Power Supply' },
  { key: 'wifi', icon: Wifi, short: 'Wi-Fi Communication' },
];

export default function ComponentSidebar({
  placedComponents,
  onTogglePlaceComponent,
  wiresConnected,
  onConnectWires,
  selectedComponent,
  onSelectComponent,
  onPlaceAll,
}) {
  const allPlaced = Object.values(placedComponents).every(Boolean);

  return (
    <div className="card lab-palette-col">
      <div className="card-header" style={{ marginBottom: '0.7rem' }}>
        <div className="card-title">
          <Grid size={16} className="text-cyan" style={{ color: '#22d3ee' }} />
          Hardware Palette
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={onPlaceAll}>
          {allPlaced ? 'All Placed' : 'Place All'}
        </button>
      </div>

      <p style={{ fontSize: '0.76rem', color: '#94a3b8', marginBottom: '0.75rem' }}>
        Add components to the virtual bench or click any part to inspect its specifications.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        {COMPONENT_LIST.map((item) => {
          const Icon = item.icon;
          const isPlaced = !!placedComponents[item.key];
          const isSelected = selectedComponent === item.key;

          return (
            <div
              key={item.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.4rem',
                padding: '0.5rem 0.6rem',
                borderRadius: '10px',
                border: isSelected
                  ? '1px solid rgba(34, 211, 238, 0.65)'
                  : '1px solid rgba(56, 189, 248, 0.14)',
                background: isSelected ? 'rgba(6, 182, 212, 0.14)' : 'rgba(9, 15, 31, 0.8)',
                cursor: 'pointer',
              }}
              onClick={() => onSelectComponent(item.key)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
                <Icon size={15} style={{ color: isPlaced ? '#22d3ee' : '#64748b', flexShrink: 0 }} />
                <div style={{ overflow: 'hidden' }}>
                  <div
                    style={{
                      fontSize: '0.79rem',
                      fontWeight: 600,
                      color: '#e2e8f0',
                      whiteSpace: 'nowrap',
                      textOverflow: 'ellipsis',
                      overflow: 'hidden',
                    }}
                  >
                    {item.short}
                  </div>
                  <div style={{ fontSize: '0.67rem', color: isPlaced ? '#34d399' : '#64748b' }}>
                    {isPlaced ? 'Mounted in Lab' : 'Click + to add'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className={`btn btn-sm ${isPlaced ? 'btn-outline' : 'btn-primary'}`}
                style={{ padding: '0.25rem 0.45rem', fontSize: '0.7rem' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onTogglePlaceComponent(item.key);
                  onSelectComponent(item.key);
                }}
              >
                {isPlaced ? <CheckCircle2 size={13} color="#34d399" /> : <PlusCircle size={13} />}
              </button>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '0.85rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(56,189,248,0.14)' }}>
        <button
          type="button"
          className={`btn ${wiresConnected ? 'btn-success' : 'btn-primary'}`}
          style={{ width: '100%' }}
          onClick={onConnectWires}
        >
          <Cable size={15} />
          {wiresConnected ? 'Jumper Wires Connected' : 'Connect Circuit Wires'}
        </button>
        <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.45rem', lineHeight: 1.4 }}>
          Maps GPIO 23, 22, 21, 19 & Common GND to Relay & 4 LED units.
        </div>
      </div>

      {selectedComponent && HARDWARE_COMPONENTS[selectedComponent] && (
        <div
          style={{
            marginTop: '0.85rem',
            padding: '0.7rem',
            borderRadius: '10px',
            background: 'rgba(3, 8, 20, 0.85)',
            border: '1px solid rgba(34, 211, 238, 0.22)',
          }}
        >
          <div style={{ fontSize: '0.72rem', color: '#22d3ee', fontWeight: 700, textTransform: 'uppercase' }}>
            Quick Pinout Summary
          </div>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, marginTop: '0.2rem', color: '#f8fafc' }}>
            {HARDWARE_COMPONENTS[selectedComponent].name}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.25rem' }}>
            {HARDWARE_COMPONENTS[selectedComponent].purpose}
          </div>
        </div>
      )}
    </div>
  );
}
