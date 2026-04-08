/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Joint {
  id: string;
  x: number;
  y: number;
  label?: string;
}

export interface ShotData {
  id: number;
  accuracy: number;
  drawForce: number;
  releaseTime: number; // ms
  drawAcceleration: number; // m/s^2
  torque: number; // Nm
  trajectoryDrift: number; // 0-10
  stability: number; // 0-100
  joints: Joint[]; // Release frame
  frames: Joint[][]; // Captured sequence leading up to release
}

export interface SessionArchive {
  id: string;
  timestamp: number;
  shots: ShotData[];
  analysis: {
    summary: string;
    release: string;
    followThrough: string;
    trajectory: string;
    score: number;
    highlightJoints: string[];
  };
  duration: number;
  avgAccuracy: number;
  avgForce: number;
  avgHeartRate: number;
  feedbackHistory: { tip: string; feedback: string }[];
}

export const CONNECTIONS: [string, string][] = [
  ['head', 'shoulder_l'], ['head', 'shoulder_r'],
  ['shoulder_l', 'shoulder_r'],
  ['shoulder_l', 'elbow_l'], ['elbow_l', 'wrist_l'],
  ['shoulder_r', 'elbow_r'], ['elbow_r', 'wrist_r'],
  ['shoulder_l', 'hip_l'], ['shoulder_r', 'hip_r'],
  ['hip_l', 'hip_r'],
  ['hip_l', 'knee_l'], ['knee_l', 'ankle_l'],
  ['hip_r', 'knee_r'], ['knee_r', 'ankle_r'],
];
