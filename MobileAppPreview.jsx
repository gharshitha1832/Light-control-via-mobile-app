import React, { useState } from 'react';
import {
  Wifi,
  WifiOff,
  Power,
  Sun,
  Home,
  Lightbulb,
  Clock,
  Sparkles,
  Battery,
  CheckCircle2,
} from 'lucide-react';

export default function MobileAppPreview({
  rooms,
  selectedRoomId,
  onSelectRoom,
  wifiState,
  ssid,
  esp32Initialized,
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
  const [phoneTab, setPhoneTab] = useState('home'); // 'home' | 'lights' | 'auto' | 'timer'
  const [timerTarget, setTimerTarget] = useState('living-room');
  const [timerAction, setTimerAction] = useState('OFF');
  const [timerSeconds, setTimerSeconds] = useState(10);

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId) || rooms[0];
  const isOnline = wifiState === 'connected' && esp32Initialized;

  return (
    <div className="phone-frame">
      <div className="phone-screen">
        {/* Phone Top Notch & Status Bar */}
        <div
          style={{
            padding: '0.35rem 0.9rem 0.45rem',
            background: 'rgba(3, 7, 18, 0.9)',
            borderBottom: '1px solid rgba(56, 189, 248, 0.14)',
          }}
        >
          <div className="phone-notch" />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '0.35rem',
              fontSize: '0.68rem',
              color: '#cbd5e1',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            <span style={{ color: isOnline ? '#22d3ee' : '#f59e0b', fontWeight: 700 }}>
              {isOnline ? 'ESP32 LINKED' : 'LOCAL DEMO'}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              {wifiState === 'connected' ? (
                <Wifi size={12} color="#22d3ee" />
              ) : (
                <WifiOff size={12} color="#64748b" />
              )}
              <Battery size={13} color="#34d399" />
            </div>
          </div>
        </div>

        {/* App Header */}
        <div style={{ padding: '0.75rem 0.85rem 0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#f8fafc' }}>
                SmartLite IoT
              </div>
              <div style={{ fontSize: '0.67rem', color: '#94a3b8' }}>
                {wifiState === 'connected' ? `Wi-Fi: ${ssid}` : 'Wi-Fi: Disconnected (Sim)'}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onChangeMode(operatingMode === 'manual' ? 'automatic' : 'manual')}
              style={{
                padding: '0.26rem 0.55rem',
                borderRadius: '999px',
                border: '1px solid rgba(34, 211, 238, 0.45)',
                background:
                  operatingMode === 'automatic'
                    ? 'rgba(139, 92, 246, 0.25)'
                    : 'rgba(6, 182, 212, 0.16)',
                color: operatingMode === 'automatic' ? '#ddd6fe' : '#67e8f9',
                fontSize: '0.67rem',
                fontWeight: 700,
                cursor: 'pointer',
                textTransform: 'uppercase',
              }}
            >
              {operatingMode} Mode
            </button>
          </div>

          {/* Master All-Lights Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem', marginTop: '0.6rem' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ fontSize: '0.72rem', padding: '0.42rem' }}
              onClick={() => onAllLights(true, 'Mobile App')}
            >
              <Power size={13} />
              All Lights ON
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ fontSize: '0.72rem', padding: '0.42rem' }}
              onClick={() => onAllLights(false, 'Mobile App')}
            >
              <Power size={13} />
              All Lights OFF
            </button>
          </div>
        </div>

        {/* Scrollable Mobile App Body */}
        <div style={{ flex: 1, padding: '0.35rem 0.85rem 0.75rem', overflowY: 'auto' }}>
          {phoneTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {/* Summary Banner */}
              <div
                style={{
                  padding: '0.6rem 0.75rem',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.25), rgba(6, 182, 212, 0.18))',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Active Lights</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc' }}>
                    {metrics.activeLights} / {metrics.totalLights} ON
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Est. Power</div>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: '#22d3ee' }}>
                    {metrics.currentPowerWatts} W
                  </div>
                </div>
              </div>

              {/* Room Tiles */}
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
                Select Room
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {rooms.map((room) => {
                  const isSel = selectedRoom?.id === room.id;
                  return (
                    <div
                      key={room.id}
                      onClick={() => onSelectRoom(room.id)}
                      style={{
                        padding: '0.6rem',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        background: room.isOn
                          ? 'rgba(6, 182, 212, 0.16)'
                          : 'rgba(15, 23, 42, 0.85)',
                        border: isSel
                          ? '1.5px solid #22d3ee'
                          : room.isOn
                          ? '1px solid rgba(34, 211, 238, 0.4)'
                          : '1px solid rgba(51, 65, 85, 0.6)',
                        transition: 'all 0.18s ease',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Lightbulb
                          size={16}
                          color={room.isOn ? room.colorHex : '#64748b'}
                          fill={room.isOn ? room.colorHex : 'none'}
                        />
                        <button
                          type="button"
                          aria-label={`Toggle ${room.name}`}
                          className={`switch ${room.isOn ? 'on' : ''}`}
                          style={{ width: '36px', height: '20px' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleRoom(room.id, null, 'Mobile App');
                          }}
                        >
                          <span
                            className="switch-knob"
                            style={{
                              width: '14px',
                              height: '14px',
                              transform: room.isOn ? 'translateX(16px)' : 'translateX(0)',
                            }}
                          />
                        </button>
                      </div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#f1f5f9', marginTop: '0.4rem' }}>
                        {room.name}
                      </div>
                      <div style={{ fontSize: '0.66rem', color: room.isOn ? '#67e8f9' : '#64748b' }}>
                        {room.isOn ? `ON • ${room.brightness}%` : 'OFF'}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected Room Detailed Brightness Control */}
              {selectedRoom && (
                <div
                  style={{
                    padding: '0.72rem',
                    borderRadius: '13px',
                    background: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(56, 189, 248, 0.25)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc' }}>
                        {selectedRoom.name}
                      </div>
                      <div style={{ fontSize: '0.67rem', color: '#94a3b8' }}>
                        GPIO {selectedRoom.gpio} • PWM Dimmer
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`btn btn-sm ${selectedRoom.isOn ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => onToggleRoom(selectedRoom.id, null, 'Mobile App')}
                    >
                      {selectedRoom.isOn ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  <div style={{ marginTop: '0.65rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.71rem',
                        color: '#cbd5e1',
                        marginBottom: '0.3rem',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Sun size={12} color="#fbbf24" /> Brightness
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', color: '#22d3ee', fontWeight: 700 }}>
                        {selectedRoom.brightness}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={selectedRoom.brightness}
                      onChange={(e) =>
                        onChangeBrightness(selectedRoom.id, Number(e.target.value), 'Mobile App')
                      }
                      className="slider"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {phoneTab === 'lights' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {rooms.map((room) => (
                <div
                  key={room.id}
                  style={{
                    padding: '0.65rem',
                    borderRadius: '12px',
                    background: 'rgba(15, 23, 42, 0.88)',
                    border: room.isOn
                      ? '1px solid rgba(34, 211, 238, 0.42)'
                      : '1px solid rgba(51, 65, 85, 0.55)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <Lightbulb
                        size={16}
                        color={room.isOn ? room.colorHex : '#64748b'}
                        fill={room.isOn ? room.colorHex : 'none'}
                      />
                      <div>
                        <div style={{ fontSize: '0.79rem', fontWeight: 700, color: '#f8fafc' }}>
                          {room.name}
                        </div>
                        <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>
                          {room.isOn ? `${room.brightness}% Brightness` : 'Light OFF'}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`switch ${room.isOn ? 'on' : ''}`}
                      onClick={() => onToggleRoom(room.id, null, 'Mobile App')}
                    >
                      <span className="switch-knob" />
                    </button>
                  </div>

                  <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={room.brightness}
                      onChange={(e) =>
                        onChangeBrightness(room.id, Number(e.target.value), 'Mobile App')
                      }
                      className="slider"
                    />
                    <span
                      style={{
                        fontSize: '0.69rem',
                        fontFamily: 'var(--font-mono)',
                        width: '34px',
                        textAlign: 'right',
                        color: '#22d3ee',
                      }}
                    >
                      {room.brightness}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {phoneTab === 'auto' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8' }}>
                SMART SCENE PRESETS
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
                {[
                  { key: 'morning', label: 'Morning Mode' },
                  { key: 'evening', label: 'Evening Mode' },
                  { key: 'night', label: 'Night Mode' },
                  { key: 'away', label: 'Away Mode' },
                ].map((preset) => (
                  <button
                    key={preset.key}
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ fontSize: '0.71rem', padding: '0.45rem' }}
                    onClick={() => onApplyPreset(preset.key)}
                  >
                    <Sparkles size={12} color="#22d3ee" />
                    {preset.label}
                  </button>
                ))}
              </div>

              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', marginTop: '0.25rem' }}>
                ACTIVE SCHEDULES
              </div>
              {schedules.map((sched) => (
                <div
                  key={sched.id}
                  style={{
                    padding: '0.55rem 0.65rem',
                    borderRadius: '10px',
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: '1px solid rgba(51, 65, 85, 0.6)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#f1f5f9' }}>
                      {sched.name}
                    </div>
                    <div style={{ fontSize: '0.66rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                      {sched.time} • {sched.action}
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`switch ${sched.enabled ? 'on' : ''}`}
                    style={{ width: '38px', height: '21px' }}
                    onClick={() => onToggleSchedule(sched.id)}
                  >
                    <span
                      className="switch-knob"
                      style={{
                        width: '15px',
                        height: '15px',
                        transform: sched.enabled ? 'translateX(17px)' : 'translateX(0)',
                      }}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}

          {phoneTab === 'timer' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                style={{
                  padding: '0.65rem',
                  borderRadius: '12px',
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#f1f5f9' }}>
                  Quick Light Timer
                </div>
                <select
                  className="select"
                  style={{ fontSize: '0.75rem', padding: '0.4rem' }}
                  value={timerTarget}
                  onChange={(e) => setTimerTarget(e.target.value)}
                >
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                  <option value="all">All Lights</option>
                </select>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
                  <select
                    className="select"
                    style={{ fontSize: '0.75rem', padding: '0.4rem' }}
                    value={timerAction}
                    onChange={(e) => setTimerAction(e.target.value)}
                  >
                    <option value="ON">Turn ON</option>
                    <option value="OFF">Turn OFF</option>
                  </select>
                  <select
                    className="select"
                    style={{ fontSize: '0.75rem', padding: '0.4rem' }}
                    value={timerSeconds}
                    onChange={(e) => setTimerSeconds(Number(e.target.value))}
                  >
                    <option value={5}>5 sec (Demo)</option>
                    <option value={10}>10 sec (Demo)</option>
                    <option value={30}>30 sec</option>
                    <option value={60}>60 sec</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onAddTimer(timerTarget, timerAction, timerSeconds)}
                >
                  <Clock size={13} />
                  Start Timer
                </button>
              </div>

              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8' }}>
                RUNNING TIMERS ({timers.length})
              </div>
              {timers.length === 0 ? (
                <div style={{ fontSize: '0.73rem', color: '#64748b', textAlign: 'center', padding: '0.6rem' }}>
                  No active timers. Start one above (requires Experiment Running).
                </div>
              ) : (
                timers.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      padding: '0.5rem 0.65rem',
                      borderRadius: '10px',
                      background: 'rgba(6, 182, 212, 0.12)',
                      border: '1px solid rgba(34, 211, 238, 0.35)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f8fafc' }}>
                        {t.roomId === 'all' ? 'All Lights' : t.roomId} → {t.action}
                      </div>
                      <div style={{ fontSize: '0.68rem', color: '#22d3ee', fontFamily: 'var(--font-mono)' }}>
                        {t.remainingSec}s remaining
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      style={{ padding: '0.2rem 0.45rem', fontSize: '0.66rem' }}
                      onClick={() => onCancelTimer(t.id)}
                    >
                      Cancel
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Bottom Phone Tab Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            borderTop: '1px solid rgba(56, 189, 248, 0.16)',
            background: 'rgba(4, 9, 20, 0.96)',
            padding: '0.42rem 0.25rem',
          }}
        >
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'lights', label: 'Lights', icon: Lightbulb },
            { id: 'auto', label: 'Auto', icon: Sparkles },
            { id: 'timer', label: 'Timer', icon: Clock },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = phoneTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPhoneTab(tab.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: active ? '#22d3ee' : '#64748b',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.18rem',
                  fontSize: '0.64rem',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Home Indicator Bar */}
        <div
          style={{
            width: '90px',
            height: '4px',
            borderRadius: '999px',
            background: 'rgba(148, 163, 184, 0.35)',
            margin: '0.35rem auto 0.45rem',
          }}
        />
      </div>

      {/* Sync Indicator Footer under phone */}
      <div
        style={{
          marginTop: '0.5rem',
          textAlign: 'center',
          fontSize: '0.72rem',
          color: '#34d399',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.35rem',
        }}
      >
        <CheckCircle2 size={13} />
        <span>Synced with Virtual ESP32 & Dashboard</span>
      </div>
    </div>
  );
}
