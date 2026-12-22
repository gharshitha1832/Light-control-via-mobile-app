import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { INITIAL_ROOMS } from '../data/labData';

export function useLightControl({
  isExperimentRunning,
  isHardwareConnected,
  integrationMode,
  backendUrl,
  addLog,
}) {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [operatingMode, setOperatingMode] = useState('manual'); // 'manual' | 'automatic'
  const [latestAction, setLatestAction] = useState('System initialized — awaiting command');
  const [lastSyncTime, setLastSyncTime] = useState(null);
  const [lightingHistory, setLightingHistory] = useState([]);
  const [energyTimeline, setEnergyTimeline] = useState([
    { label: '00s', watts: 0 },
  ]);
  const [tariffPerKwh, setTariffPerKwh] = useState(0.12);

  const roomsRef = useRef(rooms);
  roomsRef.current = rooms;

  const pushHistory = useCallback((actionText, source = 'Mobile App') => {
    const now = new Date();
    setLastSyncTime(now.toLocaleTimeString());
    setLatestAction(actionText);
    setLightingHistory((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        time: now.toLocaleTimeString(),
        action: actionText,
        source,
        simulated: integrationMode !== 'hardware',
      },
      ...prev.slice(0, 29),
    ]);
  }, [integrationMode]);

  const sendHardwareCommand = useCallback(
    async (payload) => {
      if (integrationMode !== 'hardware' || !backendUrl) return;
      try {
        await fetch(`${backendUrl.replace(/\/$/, '')}/api/lights/command`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch (err) {
        addLog?.(
          `Hardware bridge unreachable (${err.message}). Continuing in local state.`,
          'BRIDGE',
          'warn'
        );
      }
    },
    [integrationMode, backendUrl, addLog]
  );

  // Energy & operating duration ticker while experiment is running
  useEffect(() => {
    if (!isExperimentRunning) return undefined;

    const interval = setInterval(() => {
      setRooms((prev) =>
        prev.map((room) => {
          if (!room.isOn || room.brightness <= 0) return room;
          const effectiveWatts = (room.wattage * room.brightness) / 100;
          // 1 simulated second; also scale gently for observable lab energy accumulation (1s = 1 sim-minute = 1/60 hr)
          const addedWh = effectiveWatts / 60;
          return {
            ...room,
            activeSeconds: room.activeSeconds + 1,
            energyWh: Number((room.energyWh + addedWh).toFixed(4)),
          };
        })
      );

      const currentWatts = roomsRef.current.reduce((sum, r) => {
        return sum + (r.isOn ? (r.wattage * r.brightness) / 100 : 0);
      }, 0);

      setEnergyTimeline((prev) => {
        const nextLabel = new Date().toLocaleTimeString([], {
          minute: '2-digit',
          second: '2-digit',
        });
        return [...prev.slice(-17), { label: nextLabel, watts: Number(currentWatts.toFixed(2)) }];
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isExperimentRunning]);

  const toggleRoomLight = useCallback(
    (roomId, forcedState = null, source = 'Mobile App') => {
      setRooms((prev) =>
        prev.map((room) => {
          if (room.id !== roomId) return room;
          const nextOn = forcedState !== null ? forcedState : !room.isOn;
          const nextBrightness = nextOn && room.brightness === 0 ? 50 : room.brightness;
          const msg = `${room.name} Light: ${nextOn ? 'ON' : 'OFF'}${
            nextOn ? ` (${nextBrightness}% PWM)` : ''
          }.`;
          addLog?.(
            `${msg} [GPIO ${room.gpio} ${nextOn ? 'HIGH' : 'LOW'} | ${source}]`,
            'LIGHT',
            nextOn ? 'success' : 'info'
          );
          pushHistory(msg, source);
          sendHardwareCommand({
            roomId: room.id,
            gpio: room.gpio,
            isOn: nextOn,
            brightness: nextBrightness,
          });
          return {
            ...room,
            isOn: nextOn,
            brightness: nextBrightness,
            lastChanged: new Date().toLocaleTimeString(),
          };
        })
      );
    },
    [addLog, pushHistory, sendHardwareCommand]
  );

  const setRoomBrightness = useCallback(
    (roomId, brightnessValue, source = 'Mobile App') => {
      const clamped = Math.max(0, Math.min(100, Number(brightnessValue) || 0));
      setRooms((prev) =>
        prev.map((room) => {
          if (room.id !== roomId) return room;
          const nextOn = clamped > 0 ? true : false;
          const msg = `${room.name} Brightness updated to ${clamped}%.`;
          addLog?.(
            `${msg} [ESP32 GPIO ${room.gpio} PWM duty=${Math.round((clamped / 100) * 255)}/255]`,
            'PWM',
            'info'
          );
          pushHistory(msg, source);
          sendHardwareCommand({
            roomId: room.id,
            gpio: room.gpio,
            isOn: nextOn,
            brightness: clamped,
          });
          return {
            ...room,
            brightness: clamped,
            isOn: nextOn,
            lastChanged: new Date().toLocaleTimeString(),
          };
        })
      );
    },
    [addLog, pushHistory, sendHardwareCommand]
  );

  const setAllLights = useCallback(
    (turnOn, source = 'Mobile App') => {
      setRooms((prev) =>
        prev.map((room) => ({
          ...room,
          isOn: turnOn,
          brightness: turnOn && room.brightness === 0 ? 75 : room.brightness,
          lastChanged: new Date().toLocaleTimeString(),
        }))
      );
      const msg = turnOn ? 'All lights switched ON.' : 'All lights switched OFF.';
      addLog?.(`${msg} [GPIO 23, 22, 21, 19 updated via ${source}]`, 'MASTER', turnOn ? 'success' : 'warn');
      pushHistory(msg, source);
      sendHardwareCommand({ all: true, isOn: turnOn });
    },
    [addLog, pushHistory, sendHardwareCommand]
  );

  const updateRoomConfig = useCallback((roomId, updates) => {
    setRooms((prev) =>
      prev.map((room) => (room.id === roomId ? { ...room, ...updates } : room))
    );
  }, []);

  const setRoomCount = useCallback((count) => {
    const safeCount = Math.max(1, Math.min(4, Number(count) || 4));
    setRooms((prev) => {
      const base = INITIAL_ROOMS.slice(0, safeCount);
      return base.map((template) => {
        const existing = prev.find((r) => r.id === template.id);
        return existing ? existing : template;
      });
    });
  }, []);

  const resetLights = useCallback(() => {
    setRooms(INITIAL_ROOMS.map((r) => ({ ...r })));
    setOperatingMode('manual');
    setLatestAction('Experiment reset — all lights restored to initial OFF state');
    setLastSyncTime(new Date().toLocaleTimeString());
    setLightingHistory([]);
    setEnergyTimeline([{ label: '00s', watts: 0 }]);
  }, []);

  const metrics = useMemo(() => {
    const totalLights = rooms.length;
    const activeLights = rooms.filter((r) => r.isOn).length;
    const inactiveLights = totalLights - activeLights;
    const currentPowerWatts = rooms.reduce(
      (sum, r) => sum + (r.isOn ? (r.wattage * r.brightness) / 100 : 0),
      0
    );
    const totalEnergyWh = rooms.reduce((sum, r) => sum + r.energyWh, 0);
    const avgBrightness =
      activeLights > 0
        ? Math.round(
            rooms
              .filter((r) => r.isOn)
              .reduce((sum, r) => sum + r.brightness, 0) / activeLights
          )
        : 0;
    const dailyEstimatedKwh = Number(((currentPowerWatts * 6) / 1000).toFixed(3));
    const weeklyEstimatedKwh = Number((dailyEstimatedKwh * 7).toFixed(3));
    const estimatedCost = Number(((totalEnergyWh / 1000) * tariffPerKwh).toFixed(4));
    const projectedMonthlyCost = Number((dailyEstimatedKwh * 30 * tariffPerKwh).toFixed(2));

    return {
      totalLights,
      activeLights,
      inactiveLights,
      currentPowerWatts: Number(currentPowerWatts.toFixed(2)),
      totalEnergyWh: Number(totalEnergyWh.toFixed(2)),
      totalEnergyKwh: Number((totalEnergyWh / 1000).toFixed(4)),
      avgBrightness,
      dailyEstimatedKwh,
      weeklyEstimatedKwh,
      estimatedCost,
      projectedMonthlyCost,
      isSynced: isExperimentRunning && isHardwareConnected,
    };
  }, [rooms, tariffPerKwh, isExperimentRunning, isHardwareConnected]);

  return {
    rooms,
    operatingMode,
    setOperatingMode,
    latestAction,
    lastSyncTime,
    lightingHistory,
    energyTimeline,
    tariffPerKwh,
    setTariffPerKwh,
    toggleRoomLight,
    setRoomBrightness,
    setAllLights,
    updateRoomConfig,
    setRoomCount,
    resetLights,
    metrics,
  };
}
