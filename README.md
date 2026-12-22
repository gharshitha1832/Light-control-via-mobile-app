# IoT-Based Smart Lighting System Using ESP32 with Mobile Application Control

An interactive, beginner-friendly **Virtual IoT Smart Lighting Laboratory** built with React, Vite, Chart.js, Lucide React, ESP32 Arduino C++ firmware, and an optional Node.js bridge server.

Designed for B.Tech ECE IoT laboratory demonstrations, project evaluations, and academic presentations, demonstrating the complete workflow:

```text
MOBILE APPLICATION → WI-FI (2.4 GHz) → ESP32 → RELAY / LED DRIVER (PWM) → SMART LIGHTS
```

---

## Key Features

- **Virtual Hardware Laboratory**: Interactive ESP32 DevKit V1, 4-channel 5V opto-isolated relay module, 830-point breadboard, 4 low-voltage LED light units with 220Ω resistors, 5V power supply, and component specification inspector.
- **Synchronized Mobile Application Preview**: Realistic SmartLite IoT phone interface with Home, Lights, Auto, and Timer tabs, room selection (`Living Room`, `Bedroom`, `Kitchen`, `Outdoor Area`), ON/OFF switches, 0–100% PWM brightness sliders, and All Lights ON/OFF controls.
- **Circuit Design & Safety**: Low-voltage LED demonstration schematic (`GPIO 23, 22, 21, 19 + Common GND`) and opto-isolated relay guide without exposing mains-voltage wiring on beginner breadboards.
- **Automation & Scheduling**: Morning, Evening, Night, and Away preset scenes, custom schedule manager, Next Scheduled Action display, and live countdown timers.
- **Wi-Fi & Cloud Simulation**: Disconnected / Connecting / Connected states, simulated RSSI signal strength, cloud device telemetry, and lighting history (zero credentials stored or logged in frontend).
- **Energy Monitoring**: Real-time Chart.js charts (power over time, room-wise comparison, operating duration) calculated dynamically from active light states, brightness, and configurable wattage.
- **Experiment Guide, Learn & 22-Section Report**: 15-step progress tracker, 14 beginner-friendly conceptual guides, and a downloadable HTML/Markdown/PDF experiment report populated with live lab data.

---

## Project Structure

```text
├── backend/
│   └── server.js                    # Optional Node.js HTTP bridge for real hardware
├── firmware/
│   └── esp32_smart_lighting.ino     # ESP32 Arduino C++ Wi-Fi + LEDC PWM firmware
├── src/
│   ├── components/
│   │   ├── AutomationSection.jsx
│   │   ├── CircuitView.jsx
│   │   ├── CloudDashboard.jsx
│   │   ├── ComponentSidebar.jsx
│   │   ├── EnergyMonitor.jsx
│   │   ├── ESP32Board.jsx
│   │   ├── ExperimentGuide.jsx
│   │   ├── LabWorkspace.jsx
│   │   ├── LearnSection.jsx
│   │   ├── LightControl.jsx
│   │   ├── MobileAppPreview.jsx
│   │   ├── Navbar.jsx
│   │   ├── RelayModule.jsx
│   │   ├── ReportSection.jsx
│   │   ├── RoomControl.jsx
│   │   ├── ScheduleManager.jsx
│   │   ├── SettingsSection.jsx
│   │   ├── SmartHomeDashboard.jsx
│   │   ├── SmartLight.jsx
│   │   ├── SystemLogs.jsx
│   │   └── WifiDashboard.jsx
│   ├── data/
│   │   └── labData.js
│   ├── hooks/
│   │   ├── useAutomation.js
│   │   ├── useLightControl.js
│   │   └── useWifiSimulation.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## Installation & Running the Frontend

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in the terminal (default `http://localhost:5173`).

---

## Using Demo Mode & Mobile Application Preview

1. Open **Virtual Lab** in the navigation sidebar.
2. Click **START EXPERIMENT** in the top bar to boot the simulated ESP32 firmware, verify GPIO configuration, and connect simulated Wi-Fi.
3. Use the **Mobile Application Preview** on the right (or open **Mobile App Control**):
   - Select any room (`Living Room`, `Bedroom`, `Kitchen`, `Outdoor Area`).
   - Toggle lights ON/OFF or slide brightness between **0% and 100%**.
   - Watch the virtual LEDs, ESP32 GPIO pins, Relay channels, Dashboard, Live Monitor, Energy charts, and System Logs update simultaneously.
4. Click **STOP EXPERIMENT** to pause simulation & timers, or **RESET EXPERIMENT** to restore initial OFF states.

---

## ESP32 Hardware Connections (Low-Voltage Safe Demo)

| ESP32 Pin | Connection | Room Load |
|---|---|---|
| `GPIO 23` | 220Ω Resistor → LED 1 Anode (or Relay `IN1`) | Living Room |
| `GPIO 22` | 220Ω Resistor → LED 2 Anode (or Relay `IN2`) | Bedroom |
| `GPIO 21` | 220Ω Resistor → LED 3 Anode (or Relay `IN3`) | Kitchen |
| `GPIO 19` | 220Ω Resistor → LED 4 Anode (or Relay `IN4`) | Outdoor Area |
| `GND` | Common Breadboard Ground Rail & Relay `GND` | Common Return |
| `VIN / 5V` | Regulated 5V USB Power Supply & Relay `VCC` | Power Rail |

> **Safety Note:** The virtual circuit demonstrates safe low-voltage DC LEDs. Real AC mains appliances must never be wired onto a beginner breadboard and require certified enclosures and compatible PWM-dimmable LED drivers for brightness dimming.

---

## Configuring Wi-Fi & Connecting Real Hardware

1. **Firmware Setup (`firmware/esp32_smart_lighting.ino`)**:
   - Open the `.ino` file in Arduino IDE with ESP32 board support installed.
   - Set `WIFI_SSID` and `WIFI_PASSWORD` locally on your machine (never commit credentials).
   - Flash to your ESP32 DevKit V1 and note the IP address printed in Serial Monitor (`115200` baud).
2. **Backend Bridge Setup (`backend/server.js`)**:
   - Copy `.env.example` to `.env` and set `ESP32_DEVICE_URL=http://<YOUR_ESP32_IP>`.
   - Run the Node.js bridge:
     ```bash
     node backend/server.js
     ```
3. **Switch to Hardware Mode**:
   - Open **Settings** inside the web app, select **REAL HARDWARE BRIDGE**, and confirm `http://localhost:4000`.
   - Commands from the Mobile App Preview will now POST to `POST /api/lights/command` on the local backend, which forwards HTTP control requests to your ESP32.

---

## Testing the System

- Build check: `npm run build`
- Backend health check: `GET http://localhost:4000/api/health`
- Frontend verification: Test `START EXPERIMENT`, room toggles, brightness sliders, All ON/OFF, presets, countdown timers, Wi-Fi connect/disconnect, Energy charts, Terminal logs, and Report download.
