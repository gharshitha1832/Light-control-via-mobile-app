import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Navbar, SidebarNav } from './components/Navbar';
import LabWorkspace from './components/LabWorkspace';
import CircuitView from './components/CircuitView';
import MobileAppPreview from './components/MobileAppPreview';
import SmartHomeDashboard from './components/SmartHomeDashboard';
import RoomControl from './components/RoomControl';
import LightControl from './components/LightControl';
import AutomationSection from './components/AutomationSection';
import WifiDashboard from './components/WifiDashboard';
import CloudDashboard from './components/CloudDashboard';
import EnergyMonitor from './components/EnergyMonitor';
import LiveMonitor from './components/LiveMonitor';
import SystemLogs from './components/SystemLogs';
import ExperimentGuide from './components/ExperimentGuide';
import LearnSection from './components/LearnSection';
import ReportSection from './components/ReportSection';
import SettingsSection from './components/SettingsSection';
import { useWifiSimulation } from './hooks/useWifiSimulation';
import { useLightControl } from './hooks/useLightControl';
import { useAutomation } from './hooks/useAutomation';
import { Smartphone, Cpu, Wifi } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('virtual-lab');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Lab & Experiment State
  const [isExperimentRunning, setIsExperimentRunning] = useState(false);
  const [esp32Initialized, setEsp32Initialized] = useState(false);
  const [esp32DeviceId, setEsp32DeviceId] = useState('ESP32-SMART-LIGHT-01');
  const [integrationMode, setIntegrationMode] = useState('demo'); // 'demo' | 'hardware'
  const [backendUrl, setBackendUrl] = useState('http://localhost:4000');

  const [placedComponents, setPlacedComponents] = useState({
    esp32: true,
    relay: true,
    leds: true,
    breadboard: true,
    power: true,
    wifi: true,
  });
  const [wiresConnected, setWiresConnected] = useState(true);
  const [selectedComponent, setSelectedComponent] = useState('esp32');
  const [selectedRoomId, setSelectedRoomId] = useState('living-room');
  const [completedSteps, setCompletedSteps] = useState([1, 2, 3, 4]);

  const [logs, setLogs] = useState([
    {
      id: 'boot-0',
      timestamp: new Date().toLocaleTimeString(),
      tag: 'SYSTEM',
      level: 'info',
      message: 'Virtual ESP32 Smart Lighting Lab ready. Click START EXPERIMENT to begin.',
    },
  ]);

  const startTimersRef = useRef([]);

  const clearStartTimers = useCallback(() => {
    startTimersRef.current.forEach((id) => clearTimeout(id));
    startTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearStartTimers();
  }, [clearStartTimers]);

  const addLog = useCallback((message, tag = 'SYSTEM', level = 'info') => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toLocaleTimeString(),
      tag,
      level,
      message,
    };
    setLogs((prev) => [...prev.slice(-199), entry]);
  }, []);

  const markStepDone = useCallback((stepId) => {
    setCompletedSteps((prev) => (prev.includes(stepId) ? prev : [...prev, stepId]));
  }, []);

  // Core Hooks
  const wifi = useWifiSimulation({ initialSsid: 'SmartLab_2.4GHz', addLog });

  const lights = useLightControl({
    isExperimentRunning,
    isHardwareConnected: esp32Initialized && wifi.wifiState === 'connected',
    integrationMode,
    backendUrl,
    addLog,
  });

  const automation = useAutomation({
    isExperimentRunning,
    operatingMode: lights.operatingMode,
    setOperatingMode: lights.setOperatingMode,
    toggleRoomLight: lights.toggleRoomLight,
    setRoomBrightness: lights.setRoomBrightness,
    setAllLights: lights.setAllLights,
    addLog,
  });

  // Track guide steps automatically when user visits/interacts
  useEffect(() => {
    if (activeSection === 'live-monitor') markStepDone(13);
    if (activeSection === 'energy') markStepDone(14);
    if (activeSection === 'report') markStepDone(15);
  }, [activeSection, markStepDone]);

  const handleSelectRoom = useCallback(
    (roomId) => {
      setSelectedRoomId(roomId);
      markStepDone(8);
    },
    [markStepDone]
  );

  const handleToggleRoom = useCallback(
    (roomId, forcedState = null, source = 'Mobile App') => {
      lights.toggleRoomLight(roomId, forcedState, source);
      markStepDone(9);
    },
    [lights, markStepDone]
  );

  const handleChangeBrightness = useCallback(
    (roomId, val, source = 'Mobile App') => {
      lights.setRoomBrightness(roomId, val, source);
      markStepDone(10);
    },
    [lights, markStepDone]
  );

  const handleAllLights = useCallback(
    (turnOn, source = 'Mobile App') => {
      lights.setAllLights(turnOn, source);
      markStepDone(11);
    },
    [lights, markStepDone]
  );

  const handleApplyPreset = useCallback(
    (presetKey) => {
      automation.applyPresetMode(presetKey);
      markStepDone(12);
    },
    [automation, markStepDone]
  );

  // Experiment Controls
  const handleStartExperiment = useCallback(() => {
    clearStartTimers();
    setPlacedComponents({
      esp32: true,
      relay: true,
      leds: true,
      breadboard: true,
      power: true,
      wifi: true,
    });
    setWiresConnected(true);
    setIsExperimentRunning(true);
    setEsp32Initialized(true);

    addLog('Initializing ESP32... (Simulated Hardware)', 'ESP32', 'info');

    const t1 = setTimeout(() => {
      addLog('Initializing smart lighting system...', 'ESP32', 'info');
      addLog('Checking GPIO connections (23, 22, 21, 19, GND)...', 'GPIO', 'info');
    }, 250);

    const t2 = setTimeout(() => {
      addLog('GPIO configuration completed (LEDC 5kHz PWM ready).', 'GPIO', 'success');
      wifi.connectWifi();
      markStepDone(5);
      markStepDone(6);
    }, 550);

    const t3 = setTimeout(() => {
      addLog('Mobile application connected (simulation). Bidirectional sync active.', 'APP', 'success');
      markStepDone(7);
    }, 1550);

    startTimersRef.current = [t1, t2, t3];
  }, [clearStartTimers, addLog, wifi, markStepDone]);

  const handleStopExperiment = useCallback(() => {
    clearStartTimers();
    setIsExperimentRunning(false);
    setEsp32Initialized(false);
    automation.clearAllTimers();
    wifi.disconnectWifi(true);
    addLog('Experiment stopped. Active schedules, timers, and Wi-Fi simulation halted.', 'SYSTEM', 'warn');
  }, [clearStartTimers, automation, wifi, addLog]);

  const handleResetExperiment = useCallback(() => {
    clearStartTimers();
    setIsExperimentRunning(false);
    setEsp32Initialized(false);
    automation.resetAutomation();
    lights.resetLights();
    wifi.disconnectWifi(true);
    setCompletedSteps([1, 2, 3, 4]);
    setLogs([
      {
        id: `reset-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        tag: 'SYSTEM',
        level: 'info',
        message: 'Experiment reset complete. Initial light states restored. Click START EXPERIMENT to run.',
      },
    ]);
  }, [clearStartTimers, automation, lights, wifi]);

  // Component bench interactions
  const handleTogglePlaceComponent = (key) => {
    setPlacedComponents((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (next.esp32) markStepDone(1);
      if (next.relay) markStepDone(2);
      if (next.leds) markStepDone(3);
      return next;
    });
  };

  const handlePlaceAll = () => {
    setPlacedComponents({
      esp32: true,
      relay: true,
      leds: true,
      breadboard: true,
      power: true,
      wifi: true,
    });
    markStepDone(1);
    markStepDone(2);
    markStepDone(3);
    addLog('All hardware modules placed on virtual workbench.', 'LAB', 'info');
  };

  const handleConnectWires = () => {
    setWiresConnected((prev) => {
      const next = !prev;
      if (next) {
        markStepDone(4);
        addLog('Circuit connections established: GPIO 23, 22, 21, 19 & Common GND.', 'WIRING', 'success');
      } else {
        addLog('Virtual jumper wires disconnected.', 'WIRING', 'warn');
      }
      return next;
    });
  };

  const handleToggleStep = (stepId) => {
    setCompletedSteps((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const handleMarkAllSteps = () => {
    setCompletedSteps(Array.from({ length: 15 }, (_, i) => i + 1));
  };

  const mobileConnected = isExperimentRunning && wifi.wifiState === 'connected';

  const renderSection = () => {
    switch (activeSection) {
      case 'virtual-lab':
        return (
          <LabWorkspace
            placedComponents={placedComponents}
            onTogglePlaceComponent={handleTogglePlaceComponent}
            onPlaceAll={handlePlaceAll}
            wiresConnected={wiresConnected}
            onConnectWires={handleConnectWires}
            selectedComponent={selectedComponent}
            onSelectComponent={setSelectedComponent}
            esp32Initialized={esp32Initialized}
            isExperimentRunning={isExperimentRunning}
            wifiState={wifi.wifiState}
            ssid={wifi.ssid}
            signalDbm={wifi.signalDbm}
            rooms={lights.rooms}
            selectedRoomId={selectedRoomId}
            onSelectRoom={handleSelectRoom}
            operatingMode={lights.operatingMode}
            onChangeMode={lights.setOperatingMode}
            onToggleRoom={handleToggleRoom}
            onChangeBrightness={handleChangeBrightness}
            onAllLights={handleAllLights}
            schedules={automation.schedules}
            onToggleSchedule={automation.toggleSchedule}
            onApplyPreset={handleApplyPreset}
            timers={automation.timers}
            onAddTimer={automation.addTimer}
            onCancelTimer={automation.cancelTimer}
            metrics={lights.metrics}
          />
        );

      case 'circuit-design':
        return (
          <CircuitView
            rooms={lights.rooms}
            wiresConnected={wiresConnected}
            onConnectWires={handleConnectWires}
          />
        );

      case 'mobile-app':
        return (
          <div>
            <div className="section-header">
              <div>
                <h1 className="section-title">Mobile Application Control</h1>
                <p className="section-desc">
                  Interactive SmartLite IoT smartphone controller synchronized in real time with the virtual ESP32 and dashboard.
                </p>
              </div>
              <span className={`pill ${mobileConnected ? 'pill-online' : 'pill-warn'}`}>
                <Smartphone size={14} />
                {mobileConnected ? 'Connected via Wi-Fi (Sim)' : 'Local Sync Active'}
              </span>
            </div>

            <div className="grid-2" style={{ alignItems: 'start' }}>
              <MobileAppPreview
                rooms={lights.rooms}
                selectedRoomId={selectedRoomId}
                onSelectRoom={handleSelectRoom}
                wifiState={wifi.wifiState}
                ssid={wifi.ssid}
                esp32Initialized={esp32Initialized}
                operatingMode={lights.operatingMode}
                onChangeMode={lights.setOperatingMode}
                onToggleRoom={handleToggleRoom}
                onChangeBrightness={handleChangeBrightness}
                onAllLights={handleAllLights}
                schedules={automation.schedules}
                onToggleSchedule={automation.toggleSchedule}
                onApplyPreset={handleApplyPreset}
                timers={automation.timers}
                onAddTimer={automation.addTimer}
                onCancelTimer={automation.cancelTimer}
                metrics={lights.metrics}
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="card">
                  <div className="card-header">
                    <div className="card-title">
                      <Cpu size={17} color="#22d3ee" />
                      Real-Time ESP32 GPIO Response
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {lights.rooms.map((room) => (
                      <div
                        key={room.id}
                        style={{
                          padding: '0.65rem 0.8rem',
                          borderRadius: '10px',
                          background: 'rgba(9, 15, 31, 0.85)',
                          border: room.isOn
                            ? `1px solid ${room.colorHex}80`
                            : '1px solid rgba(51, 65, 85, 0.55)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{room.name}</div>
                          <div style={{ fontSize: '0.73rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                            GPIO {room.gpio} • {room.relayChannel}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span className={`pill ${room.isOn ? 'pill-online' : ''}`}>
                            {room.isOn ? `ON • ${room.brightness}%` : 'OFF'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">
                    <div className="card-title">
                      <Wifi size={17} color="#22d3ee" />
                      Communication Pipeline
                    </div>
                  </div>
                  <p style={{ fontSize: '0.83rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                    Every switch tap or slider movement in the Mobile App immediately updates the synchronized application state, triggers ESP32 GPIO PWM duty changes, logs a timestamped serial event, and recalculates energy metrics.
                  </p>
                  <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: '#22d3ee', fontFamily: 'var(--font-mono)' }}>
                    Latest Action: {lights.latestAction}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'dashboard':
        return (
          <SmartHomeDashboard
            rooms={lights.rooms}
            selectedRoomId={selectedRoomId}
            onSelectRoom={handleSelectRoom}
            metrics={lights.metrics}
            esp32Initialized={esp32Initialized}
            wifiState={wifi.wifiState}
            ssid={wifi.ssid}
            signalDbm={wifi.signalDbm}
            operatingMode={lights.operatingMode}
            onChangeMode={lights.setOperatingMode}
            onToggleRoom={handleToggleRoom}
            onChangeBrightness={handleChangeBrightness}
            onAllLights={handleAllLights}
            schedules={automation.schedules}
            onToggleSchedule={automation.toggleSchedule}
            onApplyPreset={handleApplyPreset}
            timers={automation.timers}
            onAddTimer={automation.addTimer}
            onCancelTimer={automation.cancelTimer}
            lastSyncTime={lights.lastSyncTime}
            onNavigate={setActiveSection}
          />
        );

      case 'rooms':
        return (
          <RoomControl
            rooms={lights.rooms}
            onToggleRoom={handleToggleRoom}
            onChangeBrightness={handleChangeBrightness}
            onUpdateRoomConfig={lights.updateRoomConfig}
          />
        );

      case 'light-control':
        return (
          <LightControl
            rooms={lights.rooms}
            operatingMode={lights.operatingMode}
            onChangeMode={lights.setOperatingMode}
            onToggleRoom={handleToggleRoom}
            onChangeBrightness={handleChangeBrightness}
            onAllLights={handleAllLights}
            metrics={lights.metrics}
          />
        );

      case 'automation':
        return (
          <AutomationSection
            rooms={lights.rooms}
            operatingMode={lights.operatingMode}
            onChangeMode={lights.setOperatingMode}
            schedules={automation.schedules}
            timers={automation.timers}
            nextScheduledAction={automation.nextScheduledAction}
            lastTriggeredSchedule={automation.lastTriggeredSchedule}
            onToggleSchedule={automation.toggleSchedule}
            onSaveSchedule={automation.addOrUpdateSchedule}
            onDeleteSchedule={automation.deleteSchedule}
            onRunRuleNow={(rule) => {
              automation.executeRule(rule, 'Schedule Test');
              markStepDone(12);
            }}
            onApplyPreset={handleApplyPreset}
            onAddTimer={(rId, act, sec) => {
              automation.addTimer(rId, act, sec);
              markStepDone(12);
            }}
            onCancelTimer={automation.cancelTimer}
            isExperimentRunning={isExperimentRunning}
          />
        );

      case 'wifi':
        return (
          <WifiDashboard
            ssid={wifi.ssid}
            setSsid={wifi.setSsid}
            wifiState={wifi.wifiState}
            signalDbm={wifi.signalDbm}
            signalBars={wifi.signalBars}
            signalQuality={wifi.signalQuality}
            ipAddress={wifi.ipAddress}
            statusMessage={wifi.statusMessage}
            onConnect={(s) => {
              wifi.connectWifi(s);
              markStepDone(6);
            }}
            onDisconnect={wifi.disconnectWifi}
            integrationMode={integrationMode}
          />
        );

      case 'cloud':
        return (
          <CloudDashboard
            rooms={lights.rooms}
            metrics={lights.metrics}
            esp32Initialized={esp32Initialized}
            wifiState={wifi.wifiState}
            lastSyncTime={lights.lastSyncTime}
            lightingHistory={lights.lightingHistory}
            integrationMode={integrationMode}
            backendUrl={backendUrl}
            onSyncNow={() => addLog('Cloud state snapshot synchronized (simulation).', 'CLOUD', 'info')}
          />
        );

      case 'energy':
        return (
          <EnergyMonitor
            rooms={lights.rooms}
            metrics={lights.metrics}
            energyTimeline={lights.energyTimeline}
            tariffPerKwh={lights.tariffPerKwh}
          />
        );

      case 'live-monitor':
        return (
          <LiveMonitor
            rooms={lights.rooms}
            metrics={lights.metrics}
            esp32Initialized={esp32Initialized}
            wifiState={wifi.wifiState}
            ssid={wifi.ssid}
            operatingMode={lights.operatingMode}
            latestAction={lights.latestAction}
          />
        );

      case 'logs':
        return <SystemLogs logs={logs} onClearLogs={() => setLogs([])} />;

      case 'guide':
        return (
          <ExperimentGuide
            completedSteps={completedSteps}
            onToggleStep={handleToggleStep}
            onMarkAllComplete={handleMarkAllSteps}
            onNavigate={setActiveSection}
          />
        );

      case 'learn':
        return <LearnSection />;

      case 'report':
        return (
          <ReportSection
            rooms={lights.rooms}
            metrics={lights.metrics}
            ssid={wifi.ssid}
            wifiState={wifi.wifiState}
            operatingMode={lights.operatingMode}
            schedules={automation.schedules}
            logs={logs}
            integrationMode={integrationMode}
            esp32DeviceId={esp32DeviceId}
          />
        );

      case 'settings':
        return (
          <SettingsSection
            esp32DeviceId={esp32DeviceId}
            setEsp32DeviceId={setEsp32DeviceId}
            ssid={wifi.ssid}
            setSsid={wifi.setSsid}
            rooms={lights.rooms}
            onUpdateRoomConfig={lights.updateRoomConfig}
            onSetRoomCount={lights.setRoomCount}
            operatingMode={lights.operatingMode}
            onChangeMode={lights.setOperatingMode}
            tariffPerKwh={lights.tariffPerKwh}
            setTariffPerKwh={lights.setTariffPerKwh}
            integrationMode={integrationMode}
            setIntegrationMode={setIntegrationMode}
            backendUrl={backendUrl}
            setBackendUrl={setBackendUrl}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <Navbar
        isExperimentRunning={isExperimentRunning}
        esp32Initialized={esp32Initialized}
        wifiState={wifi.wifiState}
        mobileConnected={mobileConnected}
        integrationMode={integrationMode}
        onStartExperiment={handleStartExperiment}
        onStopExperiment={handleStopExperiment}
        onResetExperiment={handleResetExperiment}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((s) => !s)}
      />

      <div className="workspace-body">
        <SidebarNav
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="main-content">{renderSection()}</main>
      </div>
    </div>
  );
}
