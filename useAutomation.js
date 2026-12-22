import { useState, useEffect, useCallback, useMemo } from 'react';
import { PRESET_SCHEDULES } from '../data/labData';

export function useAutomation({
  isExperimentRunning,
  operatingMode,
  setOperatingMode,
  toggleRoomLight,
  setRoomBrightness,
  setAllLights,
  addLog,
}) {
  const [schedules, setSchedules] = useState(PRESET_SCHEDULES);
  const [timers, setTimers] = useState([]); // { id, roomId, action, remainingSec, totalSec }
  const [lastTriggeredSchedule, setLastTriggeredSchedule] = useState(null);

  const executeRule = useCallback(
    (rule, source = 'Automation Engine') => {
      setOperatingMode('automatic');
      setLastTriggeredSchedule(`${rule.name} (${rule.action})`);
      addLog?.(`Automatic schedule activated: ${rule.name}.`, 'AUTO', 'success');

      if (rule.roomId === 'all') {
        setAllLights(rule.action === 'ON', source);
      } else if (rule.action === 'OFF') {
        toggleRoomLight(rule.roomId, false, source);
      } else {
        toggleRoomLight(rule.roomId, true, source);
        if (typeof rule.brightness === 'number') {
          setRoomBrightness(rule.roomId, rule.brightness, source);
        }
      }
    },
    [setOperatingMode, addLog, setAllLights, toggleRoomLight, setRoomBrightness]
  );

  const applyPresetMode = useCallback(
    (presetKey) => {
      setOperatingMode('automatic');
      if (presetKey === 'morning') {
        toggleRoomLight('kitchen', true, 'Morning Mode');
        setRoomBrightness('kitchen', 90, 'Morning Mode');
        toggleRoomLight('living-room', true, 'Morning Mode');
        setRoomBrightness('living-room', 75, 'Morning Mode');
        toggleRoomLight('outdoor', false, 'Morning Mode');
        addLog?.('Preset applied: Morning Mode (Kitchen 90%, Living Room 75%).', 'AUTO', 'success');
      } else if (presetKey === 'evening') {
        toggleRoomLight('living-room', true, 'Evening Mode');
        setRoomBrightness('living-room', 80, 'Evening Mode');
        toggleRoomLight('outdoor', true, 'Evening Mode');
        setRoomBrightness('outdoor', 85, 'Evening Mode');
        addLog?.('Preset applied: Evening Mode (Living Room & Outdoor ON).', 'AUTO', 'success');
      } else if (presetKey === 'night') {
        setAllLights(false, 'Night Mode');
        toggleRoomLight('bedroom', true, 'Night Mode');
        setRoomBrightness('bedroom', 25, 'Night Mode');
        addLog?.('Preset applied: Night Mode (Bedroom dimmed to 25%).', 'AUTO', 'info');
      } else if (presetKey === 'away') {
        setAllLights(false, 'Away Mode');
        toggleRoomLight('outdoor', true, 'Away Mode');
        setRoomBrightness('outdoor', 60, 'Away Mode');
        addLog?.('Preset applied: Away Mode (Indoor OFF, Outdoor security 60%).', 'AUTO', 'warn');
      }
      setLastTriggeredSchedule(`${presetKey.toUpperCase()} MODE`);
    },
    [setOperatingMode, toggleRoomLight, setRoomBrightness, setAllLights, addLog]
  );

  // Countdown timers tick every second ONLY while experiment is running
  useEffect(() => {
    if (!isExperimentRunning) return undefined;

    const interval = setInterval(() => {
      setTimers((prev) => {
        if (prev.length === 0) return prev;
        const nextTimers = [];
        for (const t of prev) {
          if (t.remainingSec <= 1) {
            // Fire timer action
            if (t.roomId === 'all') {
              setAllLights(t.action === 'ON', 'Timer Control');
            } else {
              toggleRoomLight(t.roomId, t.action === 'ON', 'Timer Control');
            }
            addLog?.(
              `Timer completed: ${t.roomId === 'all' ? 'All Lights' : t.roomId} → ${t.action}.`,
              'TIMER',
              'success'
            );
          } else {
            nextTimers.push({ ...t, remainingSec: t.remainingSec - 1 });
          }
        }
        return nextTimers;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isExperimentRunning, setAllLights, toggleRoomLight, addLog]);

  // Automatic clock schedule check every 15s in automatic mode
  useEffect(() => {
    if (!isExperimentRunning || operatingMode !== 'automatic') return undefined;

    const checkInterval = setInterval(() => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      schedules.forEach((sched) => {
        if (sched.enabled && sched.time === hhmm) {
          executeRule(sched, 'Clock Schedule');
        }
      });
    }, 15000);

    return () => clearInterval(checkInterval);
  }, [isExperimentRunning, operatingMode, schedules, executeRule]);

  const addTimer = useCallback(
    (roomId, action, seconds) => {
      const safeSec = Math.max(3, Math.min(3600, Number(seconds) || 10));
      const newTimer = {
        id: `timer-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        roomId,
        action,
        totalSec: safeSec,
        remainingSec: safeSec,
      };
      setTimers((prev) => [...prev, newTimer]);
      addLog?.(
        `Timer set: ${roomId === 'all' ? 'All Lights' : roomId} → ${action} in ${safeSec}s.`,
        'TIMER',
        'info'
      );
    },
    [addLog]
  );

  const cancelTimer = useCallback((timerId) => {
    setTimers((prev) => prev.filter((t) => t.id !== timerId));
  }, []);

  const clearAllTimers = useCallback(() => {
    setTimers([]);
  }, []);

  const toggleSchedule = useCallback((id) => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  }, []);

  const addOrUpdateSchedule = useCallback((scheduleObj) => {
    setSchedules((prev) => {
      const exists = prev.some((s) => s.id === scheduleObj.id);
      if (exists) {
        return prev.map((s) => (s.id === scheduleObj.id ? scheduleObj : s));
      }
      return [...prev, { ...scheduleObj, id: `sched-${Date.now()}` }];
    });
  }, []);

  const deleteSchedule = useCallback((id) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const resetAutomation = useCallback(() => {
    setTimers([]);
    setSchedules(PRESET_SCHEDULES);
    setLastTriggeredSchedule(null);
  }, []);

  const nextScheduledAction = useMemo(() => {
    const enabled = schedules.filter((s) => s.enabled);
    if (enabled.length === 0) return null;
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();

    const sorted = [...enabled].sort((a, b) => {
      const [ah, am] = a.time.split(':').map(Number);
      const [bh, bm] = b.time.split(':').map(Number);
      const aDiff = (ah * 60 + am - nowMin + 1440) % 1440;
      const bDiff = (bh * 60 + bm - nowMin + 1440) % 1440;
      return aDiff - bDiff;
    });

    return sorted[0];
  }, [schedules]);

  return {
    schedules,
    timers,
    lastTriggeredSchedule,
    nextScheduledAction,
    executeRule,
    applyPresetMode,
    addTimer,
    cancelTimer,
    clearAllTimers,
    toggleSchedule,
    addOrUpdateSchedule,
    deleteSchedule,
    resetAutomation,
  };
}
