import React from 'react';
import { FileText, Download, Printer } from 'lucide-react';

export default function ReportSection({
  rooms,
  metrics,
  ssid,
  wifiState,
  operatingMode,
  schedules,
  logs,
  integrationMode,
  esp32DeviceId,
}) {
  const generatedDate = new Date().toLocaleString();

  const buildMarkdownReport = () => {
    const roomRows = rooms
      .map(
        (r, i) =>
          `| ${i + 1} | ${r.name} | GPIO ${r.gpio} | ${r.relayChannel} | ${r.isOn ? 'ON' : 'OFF'} | ${r.brightness}% | ${r.wattage}W | ${r.energyWh.toFixed(2)} Wh |`
      )
      .join('\n');

    return `# IoT-Based Smart Lighting System Using ESP32 with Mobile Application Control

**Generated On:** ${generatedDate}  
**Device ID:** ${esp32DeviceId}  
**Execution Mode:** ${integrationMode === 'hardware' ? 'Real Hardware Bridge' : 'Virtual Lab Demo Simulation'}

---

## 1. Project Title
IoT-Based Smart Lighting System Using ESP32 with Mobile Application Control

## 2. Abstract
This laboratory project demonstrates a complete smart-home lighting automation platform utilizing an ESP32 Wi-Fi microcontroller, a 4-channel opto-isolated relay/driver interface, low-voltage LED light units, and a synchronized Mobile Application control interface. Users can toggle room lights, modulate brightness via PWM, apply automated schedules, monitor cloud sync status, and analyze simulated energy usage in real time.

## 3. Aim
To design and demonstrate an IoT-based smart lighting system that allows users to control multiple lights remotely through a mobile application using ESP32 and Wi-Fi communication.

## 4. Introduction
Smart lighting is a cornerstone of modern residential and commercial IoT deployments. Replacing manual mechanical wall switches with networked microcontroller actuation enables remote switching, PWM dimming, automated scheduling, and energy monitoring.

## 5. Objectives
- Interface an ESP32 DevKit V1 with four room lighting channels (GPIO 23, 22, 21, 19).
- Demonstrate safe low-voltage LED wiring alongside opto-isolated 5V relay module concepts.
- Implement a responsive Mobile Application preview synchronized with virtual hardware and cloud telemetry.
- Provide PWM brightness dimming (0%–100%), timer control, and automatic presets.
- Track simulated power consumption, energy usage, and system serial logs.

## 6. Components Required
1. ESP32 DevKit V1 (30-Pin Wi-Fi + BLE Microcontroller) — 1
2. 4-Channel 5V Opto-Isolated Relay Module — 1
3. Low-Voltage Smart LED Units — ${rooms.length}
4. 220Ω Current-Limiting Resistors — ${rooms.length}
5. 830-Point Solderless Breadboard — 1
6. Jumper Wires (M-M / M-F) — 1 set
7. 5V Regulated USB Power Supply — 1
8. Smartphone / Mobile Application Interface — 1

## 7. Hardware Description
- **ESP32 DevKit V1:** Dual-core 240 MHz Tensilica LX6 MCU with integrated 2.4 GHz Wi-Fi and 16 LEDC PWM channels.
- **Relay Module:** 5V opto-isolated switching stage isolating 3.3V GPIO control signals from load circuits.
- **Smart LED Units:** Low-voltage LED array protected by 220Ω resistors connected to Common GND.

## 8. Software Requirements
- Frontend Laboratory: React, Vite, JavaScript, CSS, Lucide React, Chart.js
- Embedded Firmware: Arduino C++ for ESP32 (WiFi.h, WebServer.h / PubSubClient, LEDC PWM)
- Optional Backend Bridge: Node.js + Express REST/WebSocket server

## 9. System Architecture
\`Mobile Application (React Preview) -> 2.4 GHz Wi-Fi (HTTP/MQTT JSON) -> ESP32 Microcontroller -> Relay / LED Driver (PWM) -> 4 Room Smart Lights\`

## 10. Block Diagram
\`[Smartphone App] <==> [Wi-Fi Router] <==> [ESP32 DevKit] ---> [Opto-Relay / 220Ω PWM] ---> [Room 1..4 Lights]\`

## 11. Circuit Connections
- ESP32 GPIO 23 -> Light 1 (${rooms[0]?.name || 'Living Room'}) via 220Ω / Relay CH1
- ESP32 GPIO 22 -> Light 2 (${rooms[1]?.name || 'Bedroom'}) via 220Ω / Relay CH2
- ESP32 GPIO 21 -> Light 3 (${rooms[2]?.name || 'Kitchen'}) via 220Ω / Relay CH3
- ESP32 GPIO 19 -> Light 4 (${rooms[3]?.name || 'Outdoor Area'}) via 220Ω / Relay CH4
- ESP32 GND -> Common Breadboard Ground Rail

## 12. Working Principle
When a user toggles a light or adjusts a brightness slider in the Mobile Application, a synchronized state command is sent over Wi-Fi to the ESP32. The ESP32 updates the corresponding GPIO digital level and LEDC PWM duty cycle (0–255), immediately illuminating or dimming the room LED and acknowledging the state back to the Cloud Dashboard and Live Monitor.

## 13. Mobile Application Design
The SmartLite IoT Mobile Preview features Home, Lights, Auto, and Timer tabs with room selection, individual switches, 0–100% brightness sliders, All Lights ON/OFF master controls, Wi-Fi status indicator, and Manual/Automatic mode switching.

## 14. Implementation Procedure
1. Place ESP32, Relay Module, Breadboard, and 4 LED units in the Virtual Lab.
2. Connect GPIO 23, 22, 21, 19 and Common GND wires.
3. Click START EXPERIMENT to initialize ESP32 firmware and Wi-Fi (${ssid}).
4. Control individual rooms and PWM brightness via the Mobile Application preview.
5. Configure Morning/Evening/Night/Away presets and countdown timers.
6. Verify telemetry on Live Monitor, Cloud Dashboard, and Energy Monitoring charts.

## 15. Sample Observations (Live Snapshot)
- **Wi-Fi Status:** ${wifiState.toUpperCase()} (SSID: ${ssid})
- **Operating Mode:** ${operatingMode.toUpperCase()}
- **Active Lights:** ${metrics.activeLights} / ${metrics.totalLights}
- **Estimated Live Power:** ${metrics.currentPowerWatts} W
- **Simulated Session Energy:** ${metrics.totalEnergyWh} Wh

| # | Room | GPIO | Relay | State | Brightness | Rated Load | Session Energy |
|---|---|---|---|---|---|---|---|
${roomRows}

## 16. Output Screenshots / Visual Verification
Refer to the Virtual Hardware Lab, Mobile Application Preview, and Chart.js Energy Monitoring panels captured during this session (${logs.length} terminal events logged).

## 17. Applications
- Residential smart home lighting automation
- Energy-saving campus and office lighting
- Automated dusk-to-dawn outdoor security illumination
- Assistive home control for elderly or differently-abled users

## 18. Advantages
- Remote wireless control via smartphone
- Smooth PWM brightness dimming and energy reduction
- Safe low-voltage demonstration architecture with opto-isolation
- Real-time status feedback and scheduling automation

## 19. Limitations
- Requires stable 2.4 GHz Wi-Fi coverage for wireless commands
- Virtual lab wattage/kWh figures are mathematical simulations rather than physical meter readings
- Real AC dimming requires compatible PWM-capable dimmable LED drivers

## 20. Future Enhancements
- Voice assistant integration (Google Assistant / Alexa)
- PIR motion and LDR ambient daylight sensors for adaptive lighting
- Persistent cloud database logging and mobile push alerts

## 21. Result
The IoT-Based Smart Lighting System using ESP32 and Mobile Application Control was successfully designed, simulated, and verified across all ${rooms.length} room channels with synchronized switching, PWM brightness control, scheduling, and energy monitoring.

## 22. Conclusion
This virtual engineering laboratory effectively demonstrates the complete IoT workflow from Mobile Application input over Wi-Fi to ESP32 GPIO actuation and real-time energy telemetry, making it suitable for B.Tech ECE IoT laboratory demonstrations and academic evaluation.
`;
  };

  const handleDownloadMarkdown = () => {
    const content = buildMarkdownReport();
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ESP32_Smart_Lighting_Experiment_Report.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadHtml = () => {
    const rowsHtml = rooms
      .map(
        (r, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${r.name}</td>
        <td>GPIO ${r.gpio}</td>
        <td>${r.isOn ? 'ON' : 'OFF'}</td>
        <td>${r.brightness}%</td>
        <td>${r.wattage}W</td>
        <td>${r.energyWh.toFixed(2)} Wh</td>
      </tr>`
      )
      .join('');

    const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>ESP32 Smart Lighting Experiment Report</title>
<style>
  body { font-family: Arial, sans-serif; max-width: 900px; margin: 32px auto; color: #0f172a; line-height: 1.6; padding: 0 16px; }
  h1 { color: #1d4ed8; border-bottom: 2px solid #06b6d4; padding-bottom: 8px; }
  h2 { color: #0f172a; margin-top: 22px; border-left: 4px solid #06b6d4; padding-left: 10px; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; }
  th, td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; }
  th { background: #f1f5f9; }
  .meta { background: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0; }
</style>
</head>
<body>
  <h1>IoT-Based Smart Lighting System Using ESP32 with Mobile Application Control</h1>
  <div class="meta">
    <strong>Generated:</strong> ${generatedDate} | <strong>Device ID:</strong> ${esp32DeviceId} | <strong>Wi-Fi:</strong> ${ssid} (${wifiState}) | <strong>Active Lights:</strong> ${metrics.activeLights}/${metrics.totalLights} | <strong>Live Power:</strong> ${metrics.currentPowerWatts} W (Simulated)
  </div>
  <h2>Live Observation Table</h2>
  <table>
    <thead><tr><th>#</th><th>Room</th><th>Pin</th><th>Status</th><th>Brightness</th><th>Rated</th><th>Session Energy</th></tr></thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <pre style="white-space: pre-wrap; font-family: inherit;">${buildMarkdownReport().replace(/</g, '&lt;')}</pre>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ESP32_Smart_Lighting_Experiment_Report.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="section-header no-print">
        <div>
          <h1 className="section-title">Experiment Report Generator</h1>
          <p className="section-desc">
            Complete 22-section academic IoT laboratory report populated with live telemetry and observations.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={handleDownloadHtml}>
            <Download size={15} /> Download Report (HTML)
          </button>
          <button type="button" className="btn btn-outline" onClick={handleDownloadMarkdown}>
            <Download size={15} /> Download Markdown
          </button>
          <button type="button" className="btn btn-outline" onClick={() => window.print()}>
            <Printer size={15} /> Print / Save PDF
          </button>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ borderBottom: '1px solid rgba(56, 189, 248, 0.25)', paddingBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#22d3ee', fontSize: '0.78rem', fontWeight: 700 }}>
            <FileText size={16} /> B.TECH ECE / IOT LABORATORY REPORT
          </div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: '0.25rem' }}>
            1. Project Title: IoT-Based Smart Lighting System Using ESP32 with Mobile Application Control
          </h2>
          <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.25rem' }}>
            Generated: {generatedDate} • ESP32 ID: {esp32DeviceId} • Wi-Fi: {ssid} ({wifiState}) • Mode: {operatingMode.toUpperCase()}
          </div>
        </div>

        <div>
          <h3 style={{ color: '#67e8f9', fontSize: '0.96rem', marginBottom: '0.25rem' }}>2. Abstract & 3. Aim</h3>
          <p style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>
            <strong>Aim:</strong> To design and demonstrate an IoT-based smart lighting system that allows users to control multiple lights remotely through a mobile application using ESP32 and Wi-Fi communication. The system models a complete SmartLite mobile UI, Wi-Fi communication link, ESP32 GPIO/PWM actuation, 4-channel opto-isolated relay module, low-voltage LED demonstration bench, automated schedules, cloud telemetry, and simulated energy monitoring.
          </p>
        </div>

        <div className="grid-2">
          <div>
            <h3 style={{ color: '#67e8f9', fontSize: '0.96rem', marginBottom: '0.25rem' }}>4. Introduction & 5. Objectives</h3>
            <ul style={{ paddingLeft: '1.1rem', fontSize: '0.82rem', color: '#cbd5e1' }}>
              <li>Interface ESP32 GPIO 23, 22, 21, and 19 to four independent lighting zones.</li>
              <li>Demonstrate synchronized Mobile App → Wi-Fi → ESP32 → Relay/LED control.</li>
              <li>Implement 0–100% PWM dimming simulation, presets, and countdown timers.</li>
              <li>Calculate dynamic power (W) and energy (Wh/kWh) estimates from live state.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: '#67e8f9', fontSize: '0.96rem', marginBottom: '0.25rem' }}>6. Components & 8. Software Requirements</h3>
            <ul style={{ paddingLeft: '1.1rem', fontSize: '0.82rem', color: '#cbd5e1' }}>
              <li>ESP32 DevKit V1, 4-Channel 5V Opto-Isolated Relay, {rooms.length}x Smart LEDs + 220Ω Resistors</li>
              <li>830-Point Breadboard, Jumper Wires, 5V Regulated USB Power Supply</li>
              <li>React + Vite + Chart.js Virtual Lab, ESP32 Arduino C++ Firmware, Node.js Bridge</li>
            </ul>
          </div>
        </div>

        <div>
          <h3 style={{ color: '#67e8f9', fontSize: '0.96rem', marginBottom: '0.35rem' }}>
            7. Hardware, 9. System Architecture, 10. Block Diagram & 11. Circuit Connections
          </h3>
          <div
            style={{
              padding: '0.75rem',
              borderRadius: '10px',
              background: 'rgba(3, 8, 20, 0.85)',
              border: '1px solid rgba(56, 189, 248, 0.2)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.77rem',
              color: '#22d3ee',
              marginBottom: '0.5rem',
            }}
          >
            [Mobile App UI] ──(Wi-Fi 2.4GHz / JSON)──▶ [ESP32 DevKit V1] ──(GPIO 23,22,21,19 + GND)──▶ [Relay / 220Ω PWM] ──▶ [4 Smart LEDs]
          </div>
          <p style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
            GPIO 23 → {rooms[0]?.name} • GPIO 22 → {rooms[1]?.name} • GPIO 21 → {rooms[2]?.name} • GPIO 19 → {rooms[3]?.name} • ESP32 GND → Common Breadboard Ground Rail.
          </p>
        </div>

        <div>
          <h3 style={{ color: '#67e8f9', fontSize: '0.96rem', marginBottom: '0.35rem' }}>
            12. Working Principle, 13. Mobile App Design & 14. Implementation Procedure
          </h3>
          <p style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
            User inputs from the SmartLite Mobile App (individual toggles, All ON/OFF, 0–100% brightness sliders, Morning/Evening/Night/Away presets, and timers) update ESP32 GPIO and LEDC PWM states over simulated or real Wi-Fi/HTTP communication, reflecting instantly on the virtual breadboard LEDs, Cloud Dashboard, and Serial Terminal.
          </p>
        </div>

        <div>
          <h3 style={{ color: '#67e8f9', fontSize: '0.96rem', marginBottom: '0.4rem' }}>
            15. Sample Observations & 16. Live Output Snapshot
          </h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>ESP32 GPIO</th>
                  <th>Relay Channel</th>
                  <th>Status</th>
                  <th>Brightness</th>
                  <th>Rated Power</th>
                  <th>Session Energy (Sim)</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600 }}>{r.name}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>GPIO {r.gpio}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{r.relayChannel}</td>
                    <td>{r.isOn ? 'ON' : 'OFF'}</td>
                    <td>{r.brightness}%</td>
                    <td>{r.wattage}W</td>
                    <td>{r.energyWh.toFixed(2)} Wh</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.45rem' }}>
            Active Schedules: {schedules.filter((s) => s.enabled).length} • Live Total Power: {metrics.currentPowerWatts} W • Terminal Events Logged: {logs.length}
          </div>
        </div>

        <div className="grid-2">
          <div>
            <h3 style={{ color: '#67e8f9', fontSize: '0.96rem', marginBottom: '0.25rem' }}>
              17. Applications & 18. Advantages
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
              Smart homes, university labs, automated street lighting, and assistive living. Provides remote wireless access, PWM dimming energy savings, scheduled automation, and safe opto-isolated control.
            </p>
          </div>
          <div>
            <h3 style={{ color: '#67e8f9', fontSize: '0.96rem', marginBottom: '0.25rem' }}>
              19. Limitations & 20. Future Enhancements
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
              Depends on 2.4 GHz Wi-Fi availability; simulated lab metrics are non-meter estimates; real AC dimming requires PWM-compatible drivers. Future upgrades: PIR occupancy sensors, LDR daylight harvesting, and voice assistant control.
            </p>
          </div>
        </div>

        <div>
          <h3 style={{ color: '#67e8f9', fontSize: '0.96rem', marginBottom: '0.25rem' }}>
            21. Result & 22. Conclusion
          </h3>
          <p style={{ fontSize: '0.84rem', color: '#e2e8f0' }}>
            <strong>Result & Conclusion:</strong> The IoT-Based Smart Lighting System using ESP32 with Mobile Application Control was successfully implemented and tested. All room lights, PWM brightness levels, schedules, timers, Wi-Fi simulation, cloud sync, and energy analytics operate in synchronized real time, fulfilling all academic and engineering laboratory objectives.
          </p>
        </div>
      </div>
    </div>
  );
}
