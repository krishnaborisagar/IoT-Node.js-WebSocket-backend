const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const path = require("path");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static(path.join(__dirname, "public")));

let sensorData = {
  temperature: 0,
  timestamp: new Date(),
};

app.get("/api/data", (req, res) => {
  res.json(sensorData);
});

wss.on("connection", (ws) => {
  console.log("Client connected");
  ws.send(JSON.stringify(sensorData));
});

setInterval(() => {
  sensorData = {
    temperature: (20 + Math.random() * 10).toFixed(2),
    timestamp: new Date(),
  };

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(sensorData));
    }
  });
}, 2000);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
