import React, { useState } from 'react';
import { CalendarClock, Plus, Trash2, Play, Edit3 } from 'lucide-react';

export default function ScheduleManager({
  rooms,
  schedules,
  onToggleSchedule,
  onSaveSchedule,
  onDeleteSchedule,
  onRunRuleNow,
}) {
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState('living-room');
  const [action, setAction] = useState('ON');
  const [brightness, setBrightness] = useState(80);
  const [time, setTime] = useState('19:00');

  const handleEdit = (sched) => {
    setEditingId(sched.id);
    setName(sched.name);
    setRoomId(sched.roomId);
    setAction(sched.action);
    setBrightness(sched.brightness ?? 80);
    setTime(sched.time);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSaveSchedule({
      id: editingId || undefined,
      name: name.trim(),
      roomId,
      action,
      brightness: action === 'OFF' ? 0 : Number(brightness),
      time,
      enabled: true,
      description: `Custom rule: ${action} ${roomId === 'all' ? 'All Lights' : roomId} at ${time}`,
    });
    setEditingId(null);
    setName('');
  };

  return (
    <div className="grid-2">
      {/* Create / Edit Schedule Form */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <CalendarClock size={17} color="#22d3ee" />
            {editingId ? 'Edit Lighting Schedule' : 'Create Lighting Schedule'}
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div>
            <label className="label">Schedule Name</label>
            <input
              className="input"
              placeholder="e.g., Study Lamp Evening ON"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="grid-2">
            <div>
              <label className="label">Target Room</label>
              <select className="select" value={roomId} onChange={(e) => setRoomId(e.target.value)}>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
                <option value="all">All Lights</option>
              </select>
            </div>
            <div>
              <label className="label">Scheduled Time</label>
              <input
                type="time"
                className="input"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid-2">
            <div>
              <label className="label">Action</label>
              <select className="select" value={action} onChange={(e) => setAction(e.target.value)}>
                <option value="ON">Turn Light ON</option>
                <option value="OFF">Turn Light OFF</option>
              </select>
            </div>
            <div>
              <label className="label">Brightness ({brightness}%)</label>
              <input
                type="range"
                min="10"
                max="100"
                disabled={action === 'OFF'}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="slider"
                style={{ marginTop: '0.6rem' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn btn-primary">
              <Plus size={15} />
              {editingId ? 'Update Schedule' : 'Add Schedule'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setEditingId(null);
                  setName('');
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Existing Schedules List */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Configured Schedules ({schedules.length})</div>
          <span className="badge badge-sim">DEMO SCHEDULER</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', maxHeight: '340px', overflowY: 'auto' }}>
          {schedules.map((sched) => (
            <div
              key={sched.id}
              style={{
                padding: '0.65rem 0.75rem',
                borderRadius: '10px',
                background: 'rgba(9, 15, 31, 0.85)',
                border: sched.enabled
                  ? '1px solid rgba(34, 211, 238, 0.35)'
                  : '1px solid rgba(51, 65, 85, 0.55)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.6rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#f8fafc' }}>
                  {sched.name}
                </div>
                <div style={{ fontSize: '0.73rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                  {sched.time} • {sched.roomId === 'all' ? 'All Lights' : sched.roomId} → {sched.action}
                  {sched.action === 'ON' ? ` (${sched.brightness}%)` : ''}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  title="Test / Trigger Now in Demo Mode"
                  onClick={() => onRunRuleNow(sched)}
                >
                  <Play size={12} /> Test
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  title="Edit Schedule"
                  onClick={() => handleEdit(sched)}
                >
                  <Edit3 size={12} />
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  title="Delete Schedule"
                  onClick={() => onDeleteSchedule(sched.id)}
                >
                  <Trash2 size={12} />
                </button>
                <button
                  type="button"
                  className={`switch ${sched.enabled ? 'on' : ''}`}
                  onClick={() => onToggleSchedule(sched.id)}
                  aria-label={`Enable ${sched.name}`}
                >
                  <span className="switch-knob" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
