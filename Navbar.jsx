import React from 'react';
import {
  Cpu,
  Play,
  Square,
  RotateCcw,
  Wifi,
  Smartphone,
  Menu,
  X,
  Zap,
  FlaskConical,
  GitBranch,
  LayoutDashboard,
  Home,
  Lightbulb,
  CalendarClock,
  Cloud,
  BarChart3,
  Activity,
  Terminal,
  ClipboardList,
  BookOpen,
  FileText,
  Settings,
} from 'lucide-react';
import { NAV_SECTIONS } from '../data/labData';

const ICON_MAP = {
  'virtual-lab': FlaskConical,
  'circuit-design': GitBranch,
  'mobile-app': Smartphone,
  dashboard: LayoutDashboard,
  rooms: Home,
  'light-control': Lightbulb,
  automation: CalendarClock,
  wifi: Wifi,
  cloud: Cloud,
  energy: BarChart3,
  'live-monitor': Activity,
  logs: Terminal,
  guide: ClipboardList,
  learn: BookOpen,
  report: FileText,
  settings: Settings,
};

export function Navbar({
  isExperimentRunning,
  esp32Initialized,
  wifiState,
  mobileConnected,
  integrationMode,
  onStartExperiment,
  onStopExperiment,
  onResetExperiment,
  sidebarOpen,
  onToggleSidebar,
}) {
  return (
    <header className="topbar">
      <div className="brand-group">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle Navigation"
        >
          {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <div className="brand-logo">
          <Cpu size={21} />
        </div>
        <div>
          <div className="brand-title">ESP32 Smart Lighting Virtual Lab</div>
          <div className="brand-subtitle">
            MOBILE APP → WI-FI → ESP32 → RELAY / PWM → SMART LIGHTS
          </div>
        </div>
      </div>

      <div className="status-pills">
        <span className={`pill ${esp32Initialized ? 'pill-online' : 'pill-warn'}`}>
          <span className={`dot ${esp32Initialized ? 'dot-pulse' : ''}`} />
          ESP32: {esp32Initialized ? 'Active' : 'Standby'}
        </span>

        <span
          className={`pill ${
            wifiState === 'connected'
              ? 'pill-cyan'
              : wifiState === 'connecting'
              ? 'pill-warn'
              : ''
          }`}
        >
          <Wifi size={13} />
          Wi-Fi: {wifiState === 'connected' ? 'Connected' : wifiState === 'connecting' ? 'Connecting' : 'Offline'}
        </span>

        <span className={`pill ${mobileConnected ? 'pill-online' : ''}`}>
          <Smartphone size={13} />
          App: {mobileConnected ? 'Synced' : 'Idle'}
        </span>

        <span className="pill pill-cyan">
          <Zap size={13} />
          {integrationMode === 'hardware' ? 'HARDWARE BRIDGE' : 'DEMO SIMULATION'}
        </span>
      </div>

      <div className="topbar-controls">
        <button
          type="button"
          className="btn btn-success btn-sm"
          onClick={onStartExperiment}
          disabled={isExperimentRunning}
        >
          <Play size={14} />
          START EXPERIMENT
        </button>
        <button
          type="button"
          className="btn btn-danger btn-sm"
          onClick={onStopExperiment}
          disabled={!isExperimentRunning}
        >
          <Square size={14} />
          STOP EXPERIMENT
        </button>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          onClick={onResetExperiment}
        >
          <RotateCcw size={14} />
          RESET EXPERIMENT
        </button>
      </div>
    </header>
  );
}

export function SidebarNav({ activeSection, onSelectSection, isOpen, onClose }) {
  const groups = ['Laboratory', 'Control', 'Automation & Cloud', 'Analytics & Logs', 'Academics', 'System'];

  return (
    <aside className={`nav-sidebar ${isOpen ? 'open' : ''}`}>
      {groups.map((group) => (
        <div key={group}>
          <div className="nav-group-label">{group}</div>
          {NAV_SECTIONS.filter((item) => item.group === group).map((item) => {
            const Icon = ICON_MAP[item.id] || Cpu;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => {
                  onSelectSection(item.id);
                  onClose?.();
                }}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
