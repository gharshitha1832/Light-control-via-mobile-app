/*
 * IoT-Based Smart Lighting System Using ESP32 with Mobile Application Control
 * Firmware: ESP32 Arduino C++ (HTTP JSON REST + LEDC PWM + Safe GPIO Mapping)
 *
 * Wiring (Low-Voltage Safe Demo / Opto-Isolated Relay Control):
 *   GPIO 23 -> Light 1 (Living Room)  | LEDC CH 0
 *   GPIO 22 -> Light 2 (Bedroom)      | LEDC CH 1
 *   GPIO 21 -> Light 3 (Kitchen)      | LEDC CH 2
 *   GPIO 19 -> Light 4 (Outdoor Area) | LEDC CH 3
 *   GND     -> Common Breadboard Ground Rail
 *
 * NOTE: Fill in WIFI_SSID and WIFI_PASSWORD locally before flashing.
 *       Never commit real credentials to source control.
 */

#include <WiFi.h>
#include <WebServer.h>

// Replace with your local 2.4 GHz Wi-Fi credentials before uploading
const char* WIFI_SSID = "YOUR_WIFI_SSID";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";

// GPIO Pin Definitions
const int LIGHT_PINS[4] = {23, 22, 21, 19};
const char* ROOM_IDS[4] = {"living-room", "bedroom", "kitchen", "outdoor"};

// LEDC PWM Settings (ESP32 Arduino Core 2.x / 3.x compatible logic)
const int PWM_FREQ = 5000;
const int PWM_RES = 8; // 0 - 255

bool lightState[4] = {false, false, false, false};
int lightBrightness[4] = {80, 60, 90, 75}; // 0 - 100%

WebServer server(80);

void applyLightOutput(int index) {
  if (index < 0 || index >= 4) return;
  int duty = lightState[index] ? map(lightBrightness[index], 0, 100, 0, 255) : 0;
  #if ESP_ARDUINO_VERSION_MAJOR >= 3
    ledcWrite(LIGHT_PINS[index], duty);
  #else
    ledcWrite(index, duty);
  #endif
}

void sendCorsHeaders() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
}

void handleStatus() {
  sendCorsHeaders();
  String json = "{\"device\":\"ESP32-SMART-LIGHT-01\",\"lights\":[";
  for (int i = 0; i < 4; i++) {
    json += "{\"room\":\"" + String(ROOM_IDS[i]) + "\",";
    json += "\"gpio\":" + String(LIGHT_PINS[i]) + ",";
    json += "\"isOn\":" + String(lightState[i] ? "true" : "false") + ",";
    json += "\"brightness\":" + String(lightBrightness[i]) + "}";
    if (i < 3) json += ",";
  }
  json += "]}";
  server.send(200, "application/json", json);
}

void handleControl() {
  sendCorsHeaders();
  if (server.method() == HTTP_OPTIONS) {
    server.send(204);
    return;
  }

  // Query parameter interface: /api/light?room=0&state=1&brightness=75
  if (server.hasArg("all")) {
    bool turnOn = server.arg("all") == "1" || server.arg("all") == "true";
    for (int i = 0; i < 4; i++) {
      lightState[i] = turnOn;
      applyLightOutput(i);
    }
    Serial.printf("[MASTER] All lights -> %s\n", turnOn ? "ON" : "OFF");
    handleStatus();
    return;
  }

  int idx = server.hasArg("room") ? server.arg("room").toInt() : 0;
  if (idx >= 0 && idx < 4) {
    if (server.hasArg("state")) {
      lightState[idx] = (server.arg("state") == "1" || server.arg("state") == "true");
    }
    if (server.hasArg("brightness")) {
      lightBrightness[idx] = constrain(server.arg("brightness").toInt(), 0, 100);
      if (lightBrightness[idx] > 0 && !server.hasArg("state")) {
        lightState[idx] = true;
      }
    }
    applyLightOutput(idx);
    Serial.printf("[LIGHT] Room %d (GPIO %d) -> %s (%d%%)\n",
                  idx, LIGHT_PINS[idx], lightState[idx] ? "ON" : "OFF", lightBrightness[idx]);
  }
  handleStatus();
}

void setup() {
  Serial.begin(115200);
  Serial.println("\nInitializing ESP32 Smart Lighting System...");

  for (int i = 0; i < 4; i++) {
    #if ESP_ARDUINO_VERSION_MAJOR >= 3
      ledcAttach(LIGHT_PINS[i], PWM_FREQ, PWM_RES);
    #else
      ledcSetup(i, PWM_FREQ, PWM_RES);
      ledcAttachPin(LIGHT_PINS[i], i);
    #endif
    applyLightOutput(i);
  }
  Serial.println("GPIO & LEDC PWM configuration completed.");

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("Connecting to Wi-Fi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWi-Fi connected!");
  Serial.print("ESP32 Local IP: ");
  Serial.println(WiFi.localIP());

  server.on("/api/status", HTTP_GET, handleStatus);
  server.on("/api/light", HTTP_ANY, handleControl);
  server.begin();
  Serial.println("HTTP Control Server started on port 80.");
}

void loop() {
  server.handleClient();
}
