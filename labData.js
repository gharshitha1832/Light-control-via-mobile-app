export const NAV_SECTIONS = [
  { group: 'Laboratory', id: 'virtual-lab', label: 'Virtual Lab' },
  { group: 'Laboratory', id: 'circuit-design', label: 'Circuit Design' },
  { group: 'Control', id: 'mobile-app', label: 'Mobile App Control' },
  { group: 'Control', id: 'dashboard', label: 'Smart Home Dashboard' },
  { group: 'Control', id: 'rooms', label: 'Room Management' },
  { group: 'Control', id: 'light-control', label: 'Light Control' },
  { group: 'Automation & Cloud', id: 'automation', label: 'Automation & Scheduling' },
  { group: 'Automation & Cloud', id: 'wifi', label: 'Wi-Fi Connectivity' },
  { group: 'Automation & Cloud', id: 'cloud', label: 'Cloud Dashboard' },
  { group: 'Analytics & Logs', id: 'energy', label: 'Energy Monitoring' },
  { group: 'Analytics & Logs', id: 'live-monitor', label: 'Live Monitor' },
  { group: 'Analytics & Logs', id: 'logs', label: 'System Logs' },
  { group: 'Academics', id: 'guide', label: 'Experiment Guide' },
  { group: 'Academics', id: 'learn', label: 'Learn' },
  { group: 'Academics', id: 'report', label: 'Report' },
  { group: 'System', id: 'settings', label: 'Settings' },
];

export const INITIAL_ROOMS = [
  {
    id: 'living-room',
    name: 'Living Room',
    gpio: 23,
    relayChannel: 'CH1',
    isOn: false,
    brightness: 80,
    wattage: 12,
    colorHex: '#38bdf8',
    warmthLabel: 'Cool Daylight (5500K)',
    activeSeconds: 0,
    energyWh: 0,
    lastChanged: null,
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    gpio: 22,
    relayChannel: 'CH2',
    isOn: false,
    brightness: 60,
    wattage: 9,
    colorHex: '#fbbf24',
    warmthLabel: 'Warm Ambient (3000K)',
    activeSeconds: 0,
    energyWh: 0,
    lastChanged: null,
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    gpio: 21,
    relayChannel: 'CH3',
    isOn: false,
    brightness: 90,
    wattage: 14,
    colorHex: '#22d3ee',
    warmthLabel: 'Crisp Task White (6000K)',
    activeSeconds: 0,
    energyWh: 0,
    lastChanged: null,
  },
  {
    id: 'outdoor',
    name: 'Outdoor Area',
    gpio: 19,
    relayChannel: 'CH4',
    isOn: false,
    brightness: 75,
    wattage: 18,
    colorHex: '#a78bfa',
    warmthLabel: 'Security Flood LED (4500K)',
    activeSeconds: 0,
    energyWh: 0,
    lastChanged: null,
  },
];

export const HARDWARE_COMPONENTS = {
  esp32: {
    id: 'esp32',
    name: 'ESP32 DevKit V1 (30-Pin)',
    category: 'Microcontroller & Wi-Fi SoC',
    description:
      'A low-cost, dual-core 32-bit Wi-Fi and Bluetooth microcontroller used as the central IoT controller in this smart lighting system.',
    purpose:
      'Receives commands from the Mobile Application over Wi-Fi (HTTP/MQTT), processes automation schedules, and drives GPIO 23, 22, 21, and 19 with digital and PWM signals.',
    workingPrinciple:
      'Runs an embedded TCP/IP stack over 2.4 GHz Wi-Fi. Its hardware LEDC (LED Control) peripheral generates 5 kHz, 8-bit PWM duty cycles (0-255) to smoothly dim compatible LED drivers, or outputs HIGH/LOW logic to trigger opto-isolated relay channels.',
    connections: [
      'GPIO 23 → Light 1 (Living Room) via 220Ω resistor / Relay CH1',
      'GPIO 22 → Light 2 (Bedroom) via 220Ω resistor / Relay CH2',
      'GPIO 21 → Light 3 (Kitchen) via 220Ω resistor / Relay CH3',
      'GPIO 19 → Light 4 (Outdoor Area) via 220Ω resistor / Relay CH4',
      'GND → Common Ground Rail on Breadboard',
      'VIN / 5V → Regulated 5V USB Power Supply',
    ],
    specs: [
      { label: 'CPU', value: 'Dual-Core Xtensa LX6 @ 240 MHz' },
      { label: 'Wireless', value: 'Wi-Fi 802.11 b/g/n (2.4 GHz) + BLE 4.2' },
      { label: 'Operating Voltage', value: '3.3V Logic (5V via USB/VIN regulator)' },
      { label: 'PWM Channels', value: '16 independent LEDC PWM channels' },
      { label: 'Flash / SRAM', value: '4 MB Flash / 520 KB SRAM' },
    ],
  },
  relay: {
    id: 'relay',
    name: '4-Channel 5V Opto-Isolated Relay Module',
    category: 'Switching & Isolation Interface',
    description:
      'Electromechanical switching board with optocouplers that isolate the low-voltage 3.3V ESP32 GPIO pins from higher-current lighting circuits.',
    purpose:
      'Safely bridges microcontroller logic signals to smart lighting loads without exposing GPIO pins to excessive current or voltage spikes.',
    workingPrinciple:
      'When an ESP32 GPIO pin activates an input channel (IN1–IN4), the internal optocoupler LED illuminates a phototransistor, energizing the 5V relay coil and closing the Normally Open (NO) contact. Note: In our virtual lab, safe low-voltage 5V LED units are demonstrated.',
    connections: [
      'VCC → 5V Power Rail',
      'GND → Common GND Rail',
      'IN1 → ESP32 GPIO 23 (Living Room)',
      'IN2 → ESP32 GPIO 22 (Bedroom)',
      'IN3 → ESP32 GPIO 21 (Kitchen)',
      'IN4 → ESP32 GPIO 19 (Outdoor Area)',
    ],
    specs: [
      { label: 'Channels', value: '4 Independent Channels (CH1–CH4)' },
      { label: 'Coil Voltage', value: '5V DC' },
      { label: 'Isolation', value: 'Optocoupler + Flyback Diode Protection' },
      { label: 'Demo Load', value: 'Low-voltage 5V LED demonstration array' },
      { label: 'Safety Note', value: 'Mains AC wiring excluded from beginner breadboard' },
    ],
  },
  leds: {
    id: 'leds',
    name: 'Smart LED Light Units (4x + 220Ω Resistors)',
    category: 'Output Actuators (Low-Voltage Demo)',
    description:
      'Four individually addressable room indicator LEDs representing Living Room, Bedroom, Kitchen, and Outdoor lighting zones.',
    purpose:
      'Visually demonstrates real-time ON/OFF states and PWM brightness dimming controlled from the mobile application.',
    workingPrinciple:
      'Each LED anode connects through a 220Ω current-limiting resistor to its assigned ESP32 GPIO/driver output, while cathodes share the common GND rail. Varying the PWM duty cycle from 0% to 100% alters average current and perceived luminosity.',
    connections: [
      'LED 1 (Living Room) Anode → 220Ω → GPIO 23 | Cathode → GND',
      'LED 2 (Bedroom) Anode → 220Ω → GPIO 22 | Cathode → GND',
      'LED 3 (Kitchen) Anode → 220Ω → GPIO 21 | Cathode → GND',
      'LED 4 (Outdoor Area) Anode → 220Ω → GPIO 19 | Cathode → GND',
    ],
    specs: [
      { label: 'Forward Voltage', value: '2.0V – 3.2V DC (Low-Voltage Safe)' },
      { label: 'Current Limiting', value: '220Ω Resistor per channel (~6–10 mA)' },
      { label: 'Dimming Method', value: 'LEDC PWM 5 kHz (0–100%)' },
      { label: 'Real-World Equivalent', value: '9W–18W Smart LED Luminaires' },
    ],
  },
  breadboard: {
    id: 'breadboard',
    name: '830-Point Solderless Breadboard & Jumper Wires',
    category: 'Prototyping Platform',
    description:
      'Reusable solderless prototyping board with dedicated +5V/3.3V and GND power rails for rapid IoT circuit assembly.',
    purpose:
      'Organizes low-voltage connections cleanly between the ESP32 DevKit, 220Ω resistors, LED indicators, and relay module.',
    workingPrinciple:
      'Internal phosphor-bronze spring clips connect terminal rows in groups of five and run continuous horizontal power buses along the top and bottom edges.',
    connections: [
      'Blue Rail (-) → ESP32 Common GND',
      'Red Rail (+) → 5V Regulated Supply',
      'Terminal Strips → Resistors, LEDs & Jumper Wires',
    ],
    specs: [
      { label: 'Tie Points', value: '830 (630 IC area + 200 power rails)' },
      { label: 'Wire Gauge', value: '22 AWG Male-to-Male / Male-to-Female Jumpers' },
      { label: 'Max Rating', value: 'Low-voltage DC prototyping only (≤12V, ≤1A)' },
    ],
  },
  power: {
    id: 'power',
    name: '5V Regulated USB / Bench Power Supply',
    category: 'Power Distribution',
    description:
      'Provides stable 5V DC power to the ESP32 DevKit VIN/USB port and the 5V relay module coil rail.',
    purpose:
      'Ensures ripple-free power during Wi-Fi transmission bursts (up to ~240 mA peak) and simultaneous relay/LED activation.',
    workingPrinciple:
      'Steps down supply voltage safely to 5V DC; the ESP32 onboard AMS1117 LDO regulator then produces 3.3V for the microcontroller core and GPIO logic.',
    connections: [
      'USB / +5V Out → ESP32 VIN & Relay VCC',
      '0V / GND → Common Ground Rail',
    ],
    specs: [
      { label: 'Output', value: '5.0V DC @ 2.0A Regulated' },
      { label: 'ESP32 Logic Rail', value: '3.3V via Onboard LDO' },
      { label: 'Protection', value: 'Over-current & Short-circuit Protected' },
    ],
  },
  wifi: {
    id: 'wifi',
    name: '2.4 GHz Wi-Fi Router & Mobile App Link',
    category: 'IoT Communication Layer',
    description:
      'Wireless local/cloud communication channel connecting the Mobile Application to the ESP32 microcontroller.',
    purpose:
      'Transmits JSON control commands (ON/OFF, brightness, schedules) and receives real-time status telemetry back from the ESP32.',
    workingPrinciple:
      'The mobile app sends an HTTP REST or MQTT publish packet to the backend/broker or ESP32 local IP; the ESP32 parses the JSON payload, updates GPIO states, and acknowledges the new state.',
    connections: [
      'Mobile App ↔ Wi-Fi AP (2.4 GHz) ↔ ESP32 Station Mode',
      'Optional Cloud Sync ↔ Secure Backend API (HTTPS)',
    ],
    specs: [
      { label: 'Frequency', value: '2.4 GHz IEEE 802.11 b/g/n' },
      { label: 'Protocols', value: 'HTTP REST / WebSocket / MQTT' },
      { label: 'Payload Format', value: 'Lightweight JSON Telemetry' },
    ],
  },
};

export const PRESET_SCHEDULES = [
  {
    id: 'sched-morning',
    name: 'Morning Mode',
    roomId: 'kitchen',
    action: 'ON',
    brightness: 90,
    time: '06:30',
    enabled: true,
    presetKey: 'morning',
    description: 'Bright Kitchen & Living Room illumination for morning routine.',
  },
  {
    id: 'sched-evening',
    name: 'Evening Mode',
    roomId: 'living-room',
    action: 'ON',
    brightness: 80,
    time: '18:30',
    enabled: true,
    presetKey: 'evening',
    description: 'Automatically turns ON Living Room & Outdoor lights at dusk.',
  },
  {
    id: 'sched-night',
    name: 'Night Mode',
    roomId: 'bedroom',
    action: 'ON',
    brightness: 25,
    time: '22:30',
    enabled: false,
    presetKey: 'night',
    description: 'Dims Bedroom light to 25% warm glow and turns off Kitchen.',
  },
  {
    id: 'sched-away',
    name: 'Away Mode',
    roomId: 'all',
    action: 'OFF',
    brightness: 0,
    time: '09:00',
    enabled: false,
    presetKey: 'away',
    description: 'Switches all indoor lights OFF while keeping Outdoor security ready.',
  },
];

export const EXPERIMENT_STEPS = [
  { id: 1, title: 'Add ESP32 to the virtual workspace', detail: 'Place the ESP32 DevKit V1 onto the Virtual Lab canvas.' },
  { id: 2, title: 'Add the relay module', detail: 'Place the 4-channel opto-isolated relay module for isolated switching.' },
  { id: 3, title: 'Add the LED light units', detail: 'Add the four room LED light units (Living Room, Bedroom, Kitchen, Outdoor).' },
  { id: 4, title: 'Establish the virtual connections', detail: 'Wire GPIO 23, 22, 21, 19 and Common GND between ESP32, Relay, and LEDs.' },
  { id: 5, title: 'Initialize the ESP32', detail: 'Click START EXPERIMENT to boot ESP32 firmware and verify GPIO configuration.' },
  { id: 6, title: 'Configure Wi-Fi connectivity', detail: 'Connect the ESP32 to your demonstration 2.4 GHz Wi-Fi SSID.' },
  { id: 7, title: 'Connect the mobile application', detail: 'Verify Mobile App telemetry sync shows Connected.' },
  { id: 8, title: 'Select a room', detail: 'Select Living Room, Bedroom, Kitchen, or Outdoor Area inside the Mobile App preview.' },
  { id: 9, title: 'Switch ON the selected light', detail: 'Toggle the room switch ON and confirm the virtual LED illuminates.' },
  { id: 10, title: 'Adjust brightness', detail: 'Move the PWM brightness slider (0%–100%) and observe light intensity changes.' },
  { id: 11, title: 'Test all-lights ON/OFF', detail: 'Use All Lights ON and All Lights OFF master controls in the Mobile App.' },
  { id: 12, title: 'Configure automatic schedules', detail: 'Enable or trigger a lighting schedule or countdown timer in Automation.' },
  { id: 13, title: 'Observe the live monitoring dashboard', detail: 'Check Live Monitor and Cloud Dashboard for synchronized room states.' },
  { id: 14, title: 'Review energy usage', detail: 'Inspect real-time wattage, room-wise energy charts, and simulated cost.' },
  { id: 15, title: 'Generate the experiment report', detail: 'Open the Report section and download the complete academic lab report.' },
];

export const LEARN_TOPICS = [
  {
    id: 'iot',
    title: '1. What is IoT (Internet of Things)?',
    summary: 'Connecting everyday physical devices to networks so they can sense, communicate, and be controlled remotely.',
    explanation:
      'The Internet of Things (IoT) links physical hardware—like lights, thermostats, and sensors—to software applications via Wi-Fi or the internet. Instead of walking to a wall switch, a user sends a command from a smartphone app through a network to a microcontroller that actuates the device.',
    example: 'Turning on your porch light from your phone before arriving home.',
    diagram: 'Phone App → Wi-Fi Router → Cloud / Local Server → ESP32 → Light Bulb',
  },
  {
    id: 'esp32',
    title: '2. What is ESP32?',
    summary: 'A powerful dual-core microcontroller with built-in Wi-Fi, Bluetooth, and 16 PWM channels.',
    explanation:
      'Developed by Espressif Systems, the ESP32 is ideal for smart-home projects because it integrates a 240 MHz processor and 2.4 GHz Wi-Fi radio on a single chip. It runs Arduino C++ or MicroPython firmware and offers multiple GPIO pins for controlling relays and LEDs.',
    example: 'Reading JSON light commands over Wi-Fi and setting GPIO 23 HIGH or PWM 75%.',
    diagram: 'Wi-Fi Antenna ↔ ESP32 SoC ↔ GPIO 23, 22, 21, 19',
  },
  {
    id: 'microcontroller',
    title: '3. What is a Microcontroller?',
    summary: 'A compact computer on a single integrated circuit containing CPU, memory, and programmable I/O pins.',
    explanation:
      'Unlike a general-purpose PC, a microcontroller (MCU) runs one dedicated control program continuously. It reads inputs, makes logical decisions, and drives output pins (HIGH = 3.3V, LOW = 0V) with microsecond precision.',
    example: 'ESP32 executing loop() to listen for app messages and update LED brightness.',
    diagram: 'CPU Core + Flash Memory + RAM + GPIO Peripherals',
  },
  {
    id: 'relay',
    title: '4. What is a Relay Module?',
    summary: 'An electrically operated switch that lets low-voltage 3.3V signals safely control separate power circuits.',
    explanation:
      'A microcontroller pin can only supply a tiny current (~12–40 mA at 3.3V). A relay uses an electromagnet (and optocoupler isolation) so that a small GPIO signal opens or closes heavier switch contacts safely.',
    example: 'ESP32 GPIO 23 energizes Relay CH1 to power a higher-wattage room luminaire.',
    diagram: 'ESP32 3.3V GPIO → Optocoupler → 5V Relay Coil → Isolated Switch Contacts',
  },
  {
    id: 'pwm',
    title: '5. What is PWM (Pulse Width Modulation)?',
    summary: 'Rapidly switching a digital pin ON and OFF thousands of times per second to control average brightness.',
    explanation:
      'Digital pins only output 0V or 3.3V—they cannot output 1.65V directly. PWM toggles the pin at ~5,000 Hz. The percentage of time the signal stays HIGH (duty cycle) controls brightness: 25% duty cycle looks dim, 100% looks full brightness. Real AC/DC dimming requires PWM-compatible LED drivers.',
    example: 'Setting brightness to 75% sends a 191/255 duty cycle on ESP32 LEDC channel 0.',
    diagram: '25% Duty [▀___▀___] Dim | 75% Duty [▀▀▀_▀▀▀_] Bright',
  },
  {
    id: 'wifi',
    title: '6. What is Wi-Fi Communication?',
    summary: 'Wireless local networking (IEEE 802.11) enabling high-speed IP communication between devices.',
    explanation:
      'In Station (STA) mode, the ESP32 joins a 2.4 GHz Wi-Fi router using an SSID and passphrase (stored securely on the device, never exposed in frontend UI). Once assigned an IP address, it exchanges HTTP or MQTT packets with the mobile app or cloud server.',
    example: 'ESP32 connects to "SmartLab_WiFi" with -54 dBm RSSI signal strength.',
    diagram: 'ESP32 (STA) ◄── 2.4 GHz RF ──► Wi-Fi Router ◄──► Smartphone',
  },
  {
    id: 'mobile-app',
    title: '7. What is a Mobile Application?',
    summary: 'A touch-friendly user interface on a smartphone for sending commands and viewing live device states.',
    explanation:
      'The mobile app acts as the human-machine interface (HMI). It translates user taps (switches, sliders, timers) into structured API/MQTT requests and updates indicators whenever the ESP32 confirms a state change.',
    example: 'Sliding Living Room brightness to 60% sends { room: "living-room", brightness: 60 }.',
    diagram: 'User Tap → Mobile UI State → Network Request → Live Confirmation Badge',
  },
  {
    id: 'smart-lighting',
    title: '8. What is Smart Lighting?',
    summary: 'Networked lighting systems offering remote switching, dimming, scheduling, and energy tracking.',
    explanation:
      'Smart lighting goes beyond manual wall switches by integrating microcontrollers, wireless control, room zoning, and automated scenes. This improves comfort, accessibility, security, and electricity savings.',
    example: 'Dimming bedroom lights to 25% at 10:30 PM automatically.',
    diagram: 'Manual Switch + App Control + Dimming + Schedules = Smart Lighting',
  },
  {
    id: 'cloud',
    title: '9. What is Cloud Computing?',
    summary: 'Remote servers that store device state, synchronize commands across networks, and log historical telemetry.',
    explanation:
      'When your phone is outside your home Wi-Fi network, a cloud broker or backend server relays commands securely between your mobile app and the ESP32 while recording timestamps and usage logs.',
    example: 'Checking from campus whether the Kitchen light was left ON at home.',
    diagram: 'Mobile App (4G/5G) → Cloud Broker (TLS) → Home Router → ESP32',
  },
  {
    id: 'energy',
    title: '10. What is Energy Monitoring?',
    summary: 'Tracking power draw (Watts) and cumulative energy (Watt-hours / kWh) based on light status and brightness.',
    explanation:
      'Power (W) equals rated wattage scaled by active status and PWM duty cycle. Integrating power over operating time gives Energy (Wh = W × hours). Smart dashboards estimate electricity cost so users can reduce waste.',
    example: 'A 12W LED at 50% brightness consumes ~6W; running 2 hours uses 12 Wh (0.012 kWh).',
    diagram: 'Active Status × Wattage × Brightness% × Time = Estimated Energy (kWh)',
  },
  {
    id: 'automation',
    title: '11. What is Automation?',
    summary: 'Executing lighting actions automatically based on time schedules, presets, or countdown timers.',
    explanation:
      'Automation removes repetitive manual switching. Time-based rules (Morning, Evening, Night, Away) and countdown timers trigger state transitions consistently while allowing manual override anytime.',
    example: 'Automatically turning ON Outdoor lighting at 18:30 every evening.',
    diagram: 'Clock / Timer Condition Met → Rule Engine → Auto-Trigger GPIO Action',
  },
  {
    id: 'comm-flow',
    title: '12. How Does Mobile-to-ESP32 Communication Work?',
    summary: 'End-to-end packet flow from smartphone tap to physical GPIO voltage change.',
    explanation:
      '1) User taps ON in the Mobile App. 2) App sends a JSON payload over Wi-Fi/HTTP/MQTT. 3) ESP32 parses the command, sets GPIO 23 PWM/Relay state, and publishes an acknowledgment. 4) Mobile App and Cloud Dashboard reflect the confirmed state.',
    example: 'Round-trip latency on local Wi-Fi is typically 15–50 milliseconds.',
    diagram: 'App Tap → JSON Payload → Wi-Fi → ESP32 Parser → GPIO23 HIGH → ACK → UI Sync',
  },
  {
    id: 'turn-on-off',
    title: '13. How Does a Smart Light Turn ON and OFF?',
    summary: 'GPIO digital logic and PWM duty-cycle modulation control current flow to the LED or relay.',
    explanation:
      'In the low-voltage demo, setting GPIO HIGH (3.3V) forward-biases the LED through a 220Ω resistor, allowing current to flow to GND so it emits light. Setting GPIO LOW (0V) stops current flow. Through a relay, the GPIO activates an isolated switch contact.',
    example: 'digitalWrite(23, HIGH) or ledcWrite(0, 204) turns Living Room LED ON at 80%.',
    diagram: 'GPIO = 3.3V (HIGH) → Current Flows → LED ON | GPIO = 0V (LOW) → LED OFF',
  },
  {
    id: 'applications',
    title: '14. Applications of Smart Lighting',
    summary: 'Real-world deployments in homes, smart campuses, hospitals, offices, and street lighting.',
    explanation:
      'Smart lighting is used in residential smart homes for comfort and security, commercial buildings for occupancy-based energy savings, street lighting with dusk-to-dawn automation, and assistive living environments for voice/app accessibility.',
    example: 'Automated campus corridor lighting cutting standby electricity costs by 30–40%.',
    diagram: 'Smart Homes • Green Offices • Smart Streetlights • Healthcare • Elder Care',
  },
];
