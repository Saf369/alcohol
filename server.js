const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Allow requests from any origin (ESP32 + frontend)
app.use(cors());
app.use(express.json());

// Store latest reading
let latestReading = {};

// Endpoint for ESP32 to send data
app.post("/update", (req, res) => {
    const { value, device } = req.body;
    if (typeof value === "number") {
        latestReading = {
            value,
            timestamp: Date.now(),
            device: device || "ESP32-MQ3"
        };
        console.log(`📡 New reading from ${latestReading.device}: ${value} ppm`);
        res.sendStatus(200);
    } else {
        res.status(400).send("Invalid data");
    }
});

// Endpoint for frontend to get latest data
app.get("/reading", (req, res) => {
    res.json(latestReading);
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://0.0.0.0:${PORT}`);
    console.log(`💡 Use your PC's IP address instead of localhost for ESP32`);
});
