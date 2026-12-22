/**
 * Optional Node.js Backend Bridge for Real Hardware / Cloud Mode
 * Uses zero third-party packages (built-in Node.js http & url modules)
 * so it runs out of the box with `node backend/server.js`.
 *
 * Security: Reads ESP32_DEVICE_URL and PORT from environment variables.
 * Never hardcode Wi-Fi passwords, API keys, or secret tokens.
 */

import http from 'node:http';

const PORT = Number(process.env.PORT || 4000);
const ESP32_DEVICE_URL = process.env.ESP32_DEVICE_URL || '';

const roomStates = {
  'living-room': { roomIndex: 0, gpio: 23, isOn: false, brightness: 80 },
  bedroom: { roomIndex: 1, gpio: 22, isOn: false, brightness: 60 },
  kitchen: { roomIndex: 2, gpio: 21, isOn: false, brightness: 90 },
  outdoor: { roomIndex: 3, gpio: 19, isOn: false, brightness: 75 },
};

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

async function forwardToEsp32(payload) {
  if (!ESP32_DEVICE_URL) return { forwarded: false, reason: 'ESP32_DEVICE_URL not configured (demo bridge)' };
  try {
    let query = '';
    if (payload.all !== undefined) {
      query = `/api/light?all=${payload.isOn ? '1' : '0'}`;
    } else if (payload.roomId && roomStates[payload.roomId]) {
      const idx = roomStates[payload.roomId].roomIndex;
      query = `/api/light?room=${idx}&state=${payload.isOn ? '1' : '0'}&brightness=${payload.brightness ?? 75}`;
    }
    if (!query) return { forwarded: false };
    const response = await fetch(`${ESP32_DEVICE_URL.replace(/\/$/, '')}${query}`);
    return { forwarded: response.ok, status: response.status };
  } catch (err) {
    return { forwarded: false, error: err.message };
  }
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.url === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      service: 'esp32-smart-lighting-bridge',
      esp32Configured: Boolean(ESP32_DEVICE_URL),
      timestamp: new Date().toISOString(),
    });
    return;
  }

  if (req.url === '/api/lights' && req.method === 'GET') {
    sendJson(res, 200, { rooms: roomStates });
    return;
  }

  if (req.url === '/api/lights/command' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', async () => {
      try {
        const payload = JSON.parse(body || '{}');
        if (payload.all !== undefined) {
          Object.values(roomStates).forEach((room) => {
            room.isOn = Boolean(payload.isOn);
          });
        } else if (payload.roomId && roomStates[payload.roomId]) {
          roomStates[payload.roomId].isOn = Boolean(payload.isOn);
          if (typeof payload.brightness === 'number') {
            roomStates[payload.roomId].brightness = Math.max(0, Math.min(100, payload.brightness));
          }
        }
        const hwResult = await forwardToEsp32(payload);
        sendJson(res, 200, { ok: true, rooms: roomStates, hardware: hwResult });
      } catch (err) {
        sendJson(res, 400, { ok: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`[SmartLighting Bridge] Listening on http://localhost:${PORT}`);
  console.log(
    ESP32_DEVICE_URL
      ? `[SmartLighting Bridge] Forwarding commands to ESP32 at ${ESP32_DEVICE_URL}`
      : '[SmartLighting Bridge] Running in local bridge demo mode (set ESP32_DEVICE_URL in .env for hardware).'
  );
});
