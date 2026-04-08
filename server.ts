import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });

  const PORT = 3000;

  // Vision Agent Simulation Logic
  io.on("connection", (socket) => {
    console.log("Client connected to Vision Agent Simulation");

    let simulationInterval: NodeJS.Timeout;

    socket.on("start_training", () => {
      console.log("Training started, beginning simulation...");
      
      simulationInterval = setInterval(() => {
        // Simulate real-time skeletal data and tactical feedback
        const timestamp = Date.now();
        const skeletalPoints = [
          { id: 'head', x: 0.5 + Math.random() * 0.005, y: 0.15 + Math.random() * 0.005 },
          { id: 'shoulder_l', x: 0.42 + Math.random() * 0.005, y: 0.25 + Math.random() * 0.005 },
          { id: 'shoulder_r', x: 0.58 + Math.random() * 0.005, y: 0.25 + Math.random() * 0.005 },
          { id: 'elbow_l', x: 0.3 + Math.random() * 0.01, y: 0.35 + Math.random() * 0.01 },
          { id: 'elbow_r', x: 0.75 + Math.random() * 0.01, y: 0.22 + Math.random() * 0.01 },
          { id: 'wrist_l', x: 0.2 + Math.random() * 0.01, y: 0.45 + Math.random() * 0.01 },
          { id: 'wrist_r', x: 0.65 + Math.random() * 0.01, y: 0.25 + Math.random() * 0.01 },
          { id: 'hip_l', x: 0.45 + Math.random() * 0.005, y: 0.55 + Math.random() * 0.005 },
          { id: 'hip_r', x: 0.55 + Math.random() * 0.005, y: 0.55 + Math.random() * 0.005 },
          { id: 'knee_l', x: 0.44 + Math.random() * 0.005, y: 0.75 + Math.random() * 0.005 },
          { id: 'knee_r', x: 0.56 + Math.random() * 0.005, y: 0.75 + Math.random() * 0.005 },
          { id: 'ankle_l', x: 0.43 + Math.random() * 0.005, y: 0.92 + Math.random() * 0.005 },
          { id: 'ankle_r', x: 0.57 + Math.random() * 0.005, y: 0.92 + Math.random() * 0.005 },
        ];

        const mockData = {
          timestamp,
          skeletalPoints,
          stanceLines: [
            { from: 'shoulder_l', to: 'shoulder_r', color: '#58e7aa' },
            { from: 'shoulder_l', to: 'elbow_l', color: '#58e7aa' },
            { from: 'elbow_l', to: 'wrist_l', color: '#58e7aa' },
            { from: 'shoulder_r', to: 'elbow_r', color: '#f2ca50' },
            { from: 'elbow_r', to: 'wrist_r', color: '#f2ca50' },
          ],
          tacticalLabels: [
            { text: "STANCE: OPTIMAL", x: 0.5, y: 0.05, color: "#58e7aa" },
            { text: `SYNC: ${(95 + Math.random() * 4).toFixed(1)}%`, x: 0.5, y: 0.08, color: "#f2ca50" }
          ],
          trajectory: Array.from({ length: 10 }, (_, i) => ({
            x: 0.2 + Math.sin(timestamp / 500 + i * 0.2) * 0.05,
            y: 0.45 + Math.cos(timestamp / 500 + i * 0.2) * 0.05
          })),
          bioFeedback: {
            bpm: Math.floor(60 + Math.random() * 15),
            sakinahLevel: Math.floor(80 + Math.random() * 20),
            mentalState: Math.random() > 0.8 ? "FLOW STATE" : "FOCUSED"
          }
        };

        socket.emit("vision_data", mockData);
      }, 100); // 10Hz updates
    });

    socket.on("stop_training", () => {
      console.log("Training stopped");
      if (simulationInterval) clearInterval(simulationInterval);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected");
      if (simulationInterval) clearInterval(simulationInterval);
    });
  });

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Mamluk Vision Agent Backend Active" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
