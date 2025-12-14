// server.js
// Backend for the Baby Monitor project

const express = require("express");
const mqtt = require("mqtt");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

// --- Configuration ---
const MQTT_BROKER = "mqtt://broker.emqx.io";
const MQTT_TOPIC = "sensors/baby_monitor_data";
const DATABASE_FILE = "database.db";
const SERVER_PORT = 8800;

// --- Database Setup ---
const db = new sqlite3.Database(DATABASE_FILE, (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to the SQLite database.");
    // Create the table if it doesn't exist
    db.run(
      `CREATE TABLE IF NOT EXISTS sensor_readings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      device_id TEXT,
      timestamp INTEGER,
      heart_rate INTEGER,
      spo2 INTEGER,
      is_crying BOOLEAN,
      cry_type TEXT,
      confidence REAL,
      audio_energy REAL,
      wifi_connected BOOLEAN,
      free_memory INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
      (err) => {
        if (err) {
          console.error("Error creating table:", err.message);
        } else {
          console.log('Table "sensor_readings" is ready.');
        }
      }
    );
  }
});

// --- MQTT Client Setup ---
const client = mqtt.connect(MQTT_BROKER);

client.on("connect", () => {
  console.log("Connected to MQTT broker.");
  client.subscribe(MQTT_TOPIC, (err) => {
    if (err) {
      console.error("Failed to subscribe to topic:", err);
    } else {
      console.log(`Subscribed to topic: ${MQTT_TOPIC}`);
    }
  });
});

client.on("message", (topic, message) => {
  if (topic === MQTT_TOPIC) {
    try {
      const data = JSON.parse(message.toString());
      console.log("Received data:", data);

      // Prepare the SQL statement
      const stmt = db.prepare(`INSERT INTO sensor_readings (
        device_id, timestamp, heart_rate, spo2, is_crying, cry_type, 
        confidence, audio_energy, wifi_connected, free_memory
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

      // Execute the statement with data
      stmt.run(
        data.device_id,
        data.timestamp,
        data.heart_rate,
        data.spo2,
        data.is_crying,
        data.cry_type,
        data.confidence,
        data.audio_energy,
        data.wifi_connected,
        data.free_memory,
        (err) => {
          if (err) {
            console.error("Error inserting data:", err.message);
          } else {
            console.log("Successfully saved data to database.");
          }
        }
      );
      stmt.finalize();
    } catch (e) {
      console.error("Failed to parse or process message:", e);
    }
  }
});

client.on("error", (err) => {
  console.error("MQTT client error:", err);
});

// --- Express API Server ---
const app = express();
app.use(cors()); // Enable CORS for all routes

app.get("/", (req, res) => {
  res.send("Baby Monitor Backend is running.");
});

// API Endpoint: Get the latest status
app.get("/api/status", (req, res) => {
  db.get(
    "SELECT * FROM sensor_readings ORDER BY created_at DESC LIMIT 1",
    (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(row || {});
    }
  );
});

// API Endpoint: Get the last 50 readings for history
app.get("/api/history", (req, res) => {
  db.all(
    "SELECT * FROM sensor_readings ORDER BY created_at DESC LIMIT 50",
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

// --- Start Server ---
app.listen(SERVER_PORT, "0.0.0.0", () => {
  console.log(`HTTP server running on http://0.0.0.0:${SERVER_PORT}`);
});

// --- Graceful Shutdown ---
process.on("SIGINT", () => {
  console.log("\nShutting down...");
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log("Closed the database connection.");
  });
  client.end();
  console.log("MQTT client disconnected.");
  process.exit(0);
});
