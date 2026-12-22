import { useState, useRef, useEffect, useCallback } from 'react';

export function useWifiSimulation({ initialSsid = 'SmartLab_2.4GHz', addLog }) {
  const [ssid, setSsid] = useState(initialSsid);
  const [wifiState, setWifiState] = useState('disconnected'); // 'disconnected' | 'connecting' | 'connected'
  const [signalDbm, setSignalDbm] = useState(-52);
  const [statusMessage, setStatusMessage] = useState('Wi-Fi idle (Simulation ready).');
  const [ipAddress, setIpAddress] = useState('--');
  const connectTimerRef = useRef(null);
  const signalTimerRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (connectTimerRef.current) {
      clearTimeout(connectTimerRef.current);
      connectTimerRef.current = null;
    }
    if (signalTimerRef.current) {
      clearInterval(signalTimerRef.current);
      signalTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const connectWifi = useCallback(
    (overrideSsid) => {
      const targetSsid = (overrideSsid ?? ssid).trim() || 'SmartLab_2.4GHz';
      if (overrideSsid !== undefined) setSsid(targetSsid);

      clearTimers();
      setWifiState('connecting');
      setStatusMessage(`Connecting to "${targetSsid}" (simulation)...`);
      addLog?.(`Connecting to Wi-Fi SSID "${targetSsid}"...`, 'WIFI', 'info');

      connectTimerRef.current = setTimeout(() => {
        setWifiState('connected');
        const simIp = '192.168.1.104';
        setIpAddress(simIp);
        setSignalDbm(-49);
        setStatusMessage(`Wi-Fi connected to "${targetSsid}" (${simIp}) [Simulation].`);
        addLog?.(`Wi-Fi connected (simulation) | IP: ${simIp} | RSSI: -49 dBm.`, 'WIFI', 'success');

        signalTimerRef.current = setInterval(() => {
          setSignalDbm((prev) => {
            const delta = Math.floor(Math.random() * 5) - 2;
            return Math.max(-72, Math.min(-41, prev + delta));
          });
        }, 4000);
      }, 950);
    },
    [ssid, clearTimers, addLog]
  );

  const disconnectWifi = useCallback(
    (silent = false) => {
      clearTimers();
      setWifiState('disconnected');
      setIpAddress('--');
      setStatusMessage('Wi-Fi disconnected (Simulation).');
      if (!silent) {
        addLog?.('Wi-Fi disconnected (simulation).', 'WIFI', 'warn');
      }
    },
    [clearTimers, addLog]
  );

  const signalBars = signalDbm >= -52 ? 4 : signalDbm >= -60 ? 3 : signalDbm >= -68 ? 2 : 1;
  const signalQuality =
    wifiState !== 'connected'
      ? 'Offline'
      : signalBars === 4
      ? 'Excellent'
      : signalBars === 3
      ? 'Good'
      : signalBars === 2
      ? 'Fair'
      : 'Weak';

  return {
    ssid,
    setSsid,
    wifiState,
    signalDbm,
    signalBars,
    signalQuality,
    ipAddress,
    statusMessage,
    connectWifi,
    disconnectWifi,
  };
}
