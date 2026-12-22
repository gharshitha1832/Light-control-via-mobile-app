import React from 'react';
import { GitBranch, ShieldAlert, CheckCircle2, Cpu } from 'lucide-react';

export default function CircuitView({ rooms, wiresConnected, onConnectWires }) {
  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Circuit Design & Pinout Schematic</h1>
          <p className="section-desc">
            Low-voltage LED demonstration schematic and opto-isolated 5V relay module connections for ESP32 DevKit V1.
          </p>
        </div>
        <button
          type="button"
          className={`btn ${wiresConnected ? 'btn-success' : 'btn-primary'}`}
          onClick={onConnectWires}
        >
          <CheckCircle2 size={15} />
          {wiresConnected ? 'Circuit Connections Verified' : 'Establish Virtual Connections'}
        </button>
      </div>

      {/* SVG Schematic Diagram */}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="card-header">
          <div className="card-title">
            <GitBranch size={17} color="#22d3ee" />
            Interactive Wiring Diagram (ESP32 → Relay / 220Ω → Smart LEDs → Common GND)
          </div>
          <span className="badge badge-sim">SAFE LOW-VOLTAGE DC</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <svg
            viewBox="0 0 920 340"
            style={{
              width: '100%',
              minWidth: '680px',
              height: 'auto',
              background: '#050a18',
              borderRadius: '12px',
              border: '1px solid rgba(56, 189, 248, 0.2)',
            }}
          >
            {/* ESP32 Block */}
            <rect x="35" y="45" width="190" height="245" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            <text x="130" y="75" textAnchor="middle" fill="#22d3ee" fontSize="14" fontWeight="700" fontFamily="monospace">
              ESP32 DEVKIT V1
            </text>
            <text x="130" y="95" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
              3.3V Logic • Wi-Fi SoC
            </text>

            {/* Relay Block */}
            <rect x="345" y="45" width="210" height="245" rx="12" fill="#0b1930" stroke="#3b82f6" strokeWidth="2" />
            <text x="450" y="75" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700" fontFamily="monospace">
              4-CH OPTO RELAY /
            </text>
            <text x="450" y="93" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700" fontFamily="monospace">
              PWM DRIVER STAGE
            </text>

            {/* LED Units Block */}
            <rect x="675" y="45" width="210" height="245" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
            <text x="780" y="75" textAnchor="middle" fill="#34d399" fontSize="13" fontWeight="700" fontFamily="monospace">
              LOW-VOLTAGE LEDs
            </text>
            <text x="780" y="93" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
              220Ω + Common GND
            </text>

            {/* Channels */}
            {rooms.map((room, index) => {
              const y = 130 + index * 38;
              const wireColor = room.isOn && wiresConnected ? room.colorHex : '#475569';
              return (
                <g key={room.id}>
                  {/* ESP32 Pin Label */}
                  <text x="205" y={y + 4} textAnchor="end" fill="#e2e8f0" fontSize="12" fontFamily="monospace">
                    GPIO {room.gpio}
                  </text>
                  <circle cx="225" cy={y} r="4.5" fill={wireColor} />

                  {/* Wire ESP32 -> Relay */}
                  <line
                    x1="225"
                    y1={y}
                    x2="345"
                    y2={y}
                    stroke={wireColor}
                    strokeWidth={room.isOn ? '3' : '2'}
                    strokeDasharray={wiresConnected ? 'none' : '6 4'}
                  />
                  <text x="285" y={y - 6} textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                    IN{index + 1}
                  </text>

                  {/* Relay Pin */}
                  <circle cx="345" cy={y} r="4.5" fill={wireColor} />
                  <text x="450" y={y + 4} textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
                    CH{index + 1}: {room.isOn ? 'ACTIVE' : 'IDLE'}
                  </text>
                  <circle cx="555" cy={y} r="4.5" fill={wireColor} />

                  {/* Wire Relay -> LED via 220Ω */}
                  <line
                    x1="555"
                    y1={y}
                    x2="675"
                    y2={y}
                    stroke={wireColor}
                    strokeWidth={room.isOn ? '3' : '2'}
                    strokeDasharray={wiresConnected ? 'none' : '6 4'}
                  />
                  <rect x="600" y={y - 7} width="32" height="14" rx="3" fill="#1e293b" stroke="#f59e0b" />
                  <text x="616" y={y + 3} textAnchor="middle" fill="#fde68a" fontSize="9" fontFamily="monospace">
                    220Ω
                  </text>

                  {/* LED Node */}
                  <circle
                    cx="700"
                    cy={y}
                    r="8"
                    fill={room.isOn ? room.colorHex : '#1e293b'}
                    stroke={room.isOn ? '#ffffff' : '#64748b'}
                  />
                  <text x="720" y={y + 4} fill="#f1f5f9" fontSize="11" fontFamily="sans-serif" fontWeight="600">
                    {room.name} ({room.isOn ? `${room.brightness}%` : 'OFF'})
                  </text>
                </g>
              );
            })}

            {/* Common GND Bus */}
            <line x1="225" y1="278" x2="780" y2="278" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="195" y="282" textAnchor="end" fill="#38bdf8" fontSize="11" fontFamily="monospace">
              GND
            </text>
            <text x="500" y="312" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace">
              COMMON GROUND (GND) RETURN RAIL — 0V REFERENCE
            </text>
          </svg>
        </div>
      </div>

      {/* Pin Mapping Table & Safety */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Cpu size={17} color="#22d3ee" />
              GPIO & Relay Pin Mapping
            </div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ESP32 Pin</th>
                  <th>Relay / Resistor</th>
                  <th>Room Load</th>
                  <th>PWM Channel</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room, idx) => (
                  <tr key={room.id}>
                    <td style={{ fontFamily: 'var(--font-mono)', color: '#22d3ee' }}>GPIO {room.gpio}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>IN{idx + 1} / 220Ω</td>
                    <td>{room.name}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>LEDC CH{idx}</td>
                  </tr>
                ))}
                <tr>
                  <td style={{ fontFamily: 'var(--font-mono)', color: '#38bdf8' }}>GND</td>
                  <td colSpan="3">Common Ground Rail (ESP32 GND + Relay GND + LED Cathodes)</td>
                </tr>
                <tr>
                  <td style={{ fontFamily: 'var(--font-mono)', color: '#34d399' }}>VIN / 5V</td>
                  <td colSpan="3">5V Regulated USB Supply → ESP32 VIN & Relay VCC</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <ShieldAlert size={17} color="#fbbf24" />
              Hardware & Safety Guidelines
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.84rem', color: '#cbd5e1' }}>
            <p>
              <strong>1. Low-Voltage Demonstration:</strong> Beginner breadboard setups must use 3.3V/5V DC LEDs with 220Ω current-limiting resistors. Never wire 230V/110V AC mains directly onto a solderless breadboard.
            </p>
            <p>
              <strong>2. PWM Dimming Note:</strong> Software PWM (0%–100% duty cycle) dims DC LEDs directly. Controlling AC mains lamps requires compatible dimmable LED drivers (TRIAC/0–10V/PWM driver), never rapid switching of a mechanical relay!
            </p>
            <p>
              <strong>3. Opto-Isolation:</strong> The 4-channel relay module provides electrical isolation between the 3.3V ESP32 GPIO pins and external switched loads.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
