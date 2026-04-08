import { io, Socket } from "socket.io-client";

export interface VisionData {
  timestamp: number;
  skeletalPoints: Array<{ id: string; x: number; y: number }>;
  stanceLines: Array<{ from: string; to: string; color: string }>;
  tacticalLabels: Array<{ text: string; x: number; y: number; color: string }>;
  trajectory: Array<{ x: number; y: number }>;
  bioFeedback?: {
    bpm: number;
    sakinahLevel: number; // 0-100
    mentalState: string;
  };
}

class VisionAgentService {
  private socket: Socket | null = null;
  private listeners: ((data: VisionData) => void)[] = [];

  connect() {
    if (this.socket?.connected) return;

    // In this environment, the backend is on the same host/port
    this.socket = io();

    this.socket.on("connect", () => {
      console.log("Connected to Vision Agent Backend");
    });

    this.socket.on("vision_data", (data: VisionData) => {
      this.listeners.forEach(listener => listener(data));
    });

    this.socket.on("disconnect", () => {
      console.log("Disconnected from Vision Agent Backend");
    });
  }

  startTraining() {
    this.socket?.emit("start_training");
  }

  stopTraining() {
    this.socket?.emit("stop_training");
  }

  onData(callback: (data: VisionData) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  disconnect() {
    this.socket?.disconnect();
    this.socket = null;
  }

  isConnected() {
    return this.socket?.connected || false;
  }
}

export const visionAgentService = new VisionAgentService();
