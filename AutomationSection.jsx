import React, { useState } from 'react';
import { Sparkles, Clock, Sunrise, Sunset, Moon, Shield } from 'lucide-react';
import ScheduleManager from './ScheduleManager';

export default function AutomationSection({
  rooms,
  operatingMode,
  onChangeMode,
  schedules,
  timers,
  nextScheduledAction,
  lastTriggeredSchedule,
  onToggleSchedule,
  onSaveSchedule,
  onDeleteSchedule,
  onRunRuleNow,
  onApplyPreset,
  onAddTimer,
  onCancelTimer,
  isExperimentRunning,
}) {
  const [timerRoom, setTimerRoom] = useState('living-room');
  const [timerAction, setTimerAction] = useState('OFF');
  const [timerDuration, setTimerDuration] = useState(15);

  const presets = [
    { key: 'morning', title: 'Morning Mode', desc: 'Kitchen 90% & Living Room 75% ON', icon: Sunrise, color: '#fbbf24' },
    { key: 'evening', title: 'Evening Mode', desc: 'Living Room 80% & Outdoor 85% ON', icon: Sunset, color: '#38bdf8' },
    { key: 'night', title: 'Night Mode', desc: 'All OFF except Bedroom 25% dim', icon: Moon, color: '#a78bfa' },
    { key: 'away', title: 'Away Mode', desc: 'Indoor OFF, Outdoor security 60%', icon: Shield, color: '#34d399' },
  ];

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">Automation & Smart Scheduling</h1>
          <p className="section-desc">
            Configure preset scenes, morning/evening room schedules, and live countdown timers.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span className={`pill ${operatingMode === 'automatic' ? 'pill-online' : 'pill-cyan'}`}>
            Mode: {operatingMode.toUpperCase()}
          </span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onChangeMode(operatingMode === 'automatic' ? 'manual' : 'automatic')}
          >
            Switch to {operatingMode === 'automatic' ? 'Manual' : 'Automatic'}
          </button>
        </div>
      </div>

      {/* Next Scheduled Action + Preset Modes */}
      <div className="grid-2" style={{ marginBottom: '1rem' }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Sparkles size={17} color="#22d3ee" />
              Next Scheduled Action
            </div>
            <span className="badge badge-sim">AUTO ENGINE</span>
          </div>

          {nextScheduledAction ? (
            <div
              style={{
                padding: '0.85rem',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.18), rgba(6, 182, 212, 0.14))',
                border: '1px solid rgba(34, 211, 238, 0.3)',
              }}
            >
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#f8fafc' }}>
                {nextScheduledAction.name} @ {nextScheduledAction.time}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#cbd5e1', marginTop: '0.25rem' }}>
                Target: <strong>{nextScheduledAction.roomId}</strong> →{' '}
                <strong>{nextScheduledAction.action}</strong>
                {nextScheduledAction.action === 'ON' ? ` (${nextScheduledAction.brightness}%)` : ''}
              </div>
              {lastTriggeredSchedule && (
                <div style={{ fontSize: '0.75rem', color: '#34d399', marginTop: '0.4rem' }}>
                  Last Triggered: {lastTriggeredSchedule}
                </div>
              )}
            </div>
          ) : (
            <div style={{ color: '#94a3b8', fontSize: '0.84rem' }}>
              No enabled schedules. Enable or create a schedule below.
            </div>
          )}

          {/* Countdown Timer Creator */}
          <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid rgba(56,189,248,0.14)' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={15} color="#22d3ee" /> Timer-Based Control
              {!isExperimentRunning && (
                <span style={{ fontSize: '0.72rem', color: '#fbbf24' }}>(Start Experiment for live countdown)</span>
              )}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '0.45rem' }}>
              <select className="select" value={timerRoom} onChange={(e) => setTimerRoom(e.target.value)}>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
                <option value="all">All Lights</option>
              </select>
              <select className="select" value={timerAction} onChange={(e) => setTimerAction(e.target.value)}>
                <option value="ON">Turn ON</option>
                <option value="OFF">Turn OFF</option>
              </select>
              <input
                type="number"
                min="3"
                max="3600"
                className="input"
                value={timerDuration}
                onChange={(e) => setTimerDuration(Number(e.target.value))}
                title="Seconds"
              />
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onAddTimer(timerRoom, timerAction, timerDuration)}
              >
                Set ({timerDuration}s)
              </button>
            </div>

            {timers.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.65rem' }}>
                {timers.map((t) => (
                  <span key={t.id} className="pill pill-cyan">
                    {t.roomId} → {t.action} in {t.remainingSec}s
                    <button
                      type="button"
                      onClick={() => onCancelTimer(t.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#fda4af',
                        cursor: 'pointer',
                        marginLeft: '0.25rem',
                        fontWeight: 700,
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Preset Scenes */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Preset Smart Lighting Scenes</div>
            <span className="badge badge-sim">ONE-TAP DEMO</span>
          </div>
          <div className="grid-2">
            {presets.map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => onApplyPreset(p.key)}
                  style={{
                    textAlign: 'left',
                    padding: '0.8rem',
                    borderRadius: '12px',
                    background: 'rgba(9, 15, 31, 0.88)',
                    border: '1px solid rgba(56, 189, 248, 0.2)',
                    cursor: 'pointer',
                    color: '#f8fafc',
                    fontFamily: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.86rem' }}>
                    <Icon size={16} color={p.color} />
                    {p.title}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem' }}>{p.desc}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <ScheduleManager
        rooms={rooms}
        schedules={schedules}
        onToggleSchedule={onToggleSchedule}
        onSaveSchedule={onSaveSchedule}
        onDeleteSchedule={onDeleteSchedule}
        onRunRuleNow={onRunRuleNow}
      />
    </div>
  );
}
