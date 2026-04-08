import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Target, 
  Activity, 
  Wind, 
  ChevronLeft, 
  Settings, 
  Play, 
  Pause, 
  RotateCcw,
  Zap,
  Crosshair,
  Maximize2,
  Volume2,
  Info,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  Mic,
  Sparkles,
  Scan,
  TrendingUp,
  Trophy,
  History,
  Trash2,
  Database,
  Calendar,
  SkipBack,
  SkipForward,
  Share,
  BarChart3,
  Heart,
  CheckCircle2,
  FastForward,
  ChevronRight,
  X,
  Camera,
  Settings2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { Link } from 'react-router-dom';
import { getCoachingFeedback, getCoachingVoice, getShotAnalysis } from '../services/aiCoachingService';
import { visionAgentService, VisionData } from '../services/visionAgentService';
import { Joint, ShotData, SessionArchive, CONNECTIONS } from '../types';

const IDEAL_STANCE: Joint[] = [
  { id: 'head', x: 50, y: 15, label: 'Head' },
  { id: 'shoulder_l', x: 42, y: 25, label: 'Shoulder L' },
  { id: 'shoulder_r', x: 58, y: 25, label: 'Shoulder R' },
  { id: 'elbow_l', x: 30, y: 35, label: 'Elbow L' },
  { id: 'elbow_r', x: 75, y: 22, label: 'Elbow R (Draw)' },
  { id: 'wrist_l', x: 20, y: 45, label: 'Wrist L (Bow)' },
  { id: 'wrist_r', x: 65, y: 25, label: 'Wrist R (String)' },
  { id: 'hip_l', x: 45, y: 55, label: 'Hip L' },
  { id: 'hip_r', x: 55, y: 55, label: 'Hip R' },
  { id: 'knee_l', x: 44, y: 75, label: 'Knee L' },
  { id: 'knee_r', x: 56, y: 75, label: 'Knee R' },
  { id: 'ankle_l', x: 43, y: 92, label: 'Ankle L' },
  { id: 'ankle_r', x: 57, y: 92, label: 'Ankle R' },
];

export default function Training() {
  const [isActive, setIsActive] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [heartRate, setHeartRate] = useState(72);
  const [accuracy, setAccuracy] = useState(94.2);
  const [drawForce, setDrawForce] = useState(42);
  const [coachingTip, setCoachingTip] = useState<{ tip: string, category: string } | null>(null);
  const [isCoachingLoading, setIsCoachingLoading] = useState(false);
  
  // Shot History & Analysis
  const [shots, setShots] = useState<ShotData[]>([]);
  const [shotAnalysis, setShotAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  
  // Archives State
  const [archives, setArchives] = useState<SessionArchive[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [overlaySettings, setOverlaySettings] = useState({
    stanceLines: true,
    skeletalPoints: true,
    tacticalLabels: true,
    trajectory: true,
    showSettings: false
  });
  const [tipFeedback, setTipFeedback] = useState<string>('');
  const [feedbackHistory, setFeedbackHistory] = useState<{ tip: string, feedback: string }[]>([]);
  const [compareSessions, setCompareSessions] = useState<string[]>([]);
  const [isComparing, setIsComparing] = useState(false);
  const [isVisionConnected, setIsVisionConnected] = useState(false);
  const [visionData, setVisionData] = useState<VisionData | null>(null);

  // Historical chart data
  const historicalData = useMemo(() => {
    return shots.slice(-10).map((shot, index) => ({
      name: `S${shots.length - shots.slice(-10).length + index + 1}`,
      accuracy: shot.accuracy,
      drawForce: shot.drawForce,
    }));
  }, [shots]);
  
  // Voice Commands State
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState<string | null>(null);
  const [voiceStatus, setVoiceStatus] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    visionAgentService.connect();
    const unsubscribe = visionAgentService.onData((data) => {
      setVisionData(data);
      setIsVisionConnected(true);
    });

    const checkConnection = setInterval(() => {
      setIsVisionConnected(visionAgentService.isConnected());
    }, 2000);

    return () => {
      unsubscribe();
      clearInterval(checkConnection);
      visionAgentService.disconnect();
    };
  }, []);

  useEffect(() => {
    if (isActive) {
      visionAgentService.startTraining();
    } else {
      visionAgentService.stopTraining();
    }
  }, [isActive]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const command = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
        setLastCommand(command);
        
        // Clear command display after 3 seconds
        setTimeout(() => {
          setLastCommand(null);
          setVoiceStatus(null);
        }, 3000);
        
        if (command.includes('start') || command.includes('begin') || command.includes('go')) {
          setIsActive(true);
          setVoiceStatus("Session Started");
        } else if (command.includes('pause') || command.includes('stop') || command.includes('hold')) {
          setIsActive(false);
          setVoiceStatus("Session Paused");
        } else if (command.includes('reset') || command.includes('restart')) {
          setSessionTime(0);
          setShots([]);
          setShotAnalysis(null);
          setIsActive(false);
          setVoiceStatus("Session Reset");
        } else if (command.includes('save') || command.includes('archive')) {
          if (shots.length > 0 && shotAnalysis) {
            const newArchive: SessionArchive = {
              id: `session-${Date.now()}`,
              timestamp: Date.now(),
              shots: [...shots],
              analysis: shotAnalysis,
              duration: sessionTime,
              avgAccuracy: shots.reduce((acc, s) => acc + s.accuracy, 0) / shots.length,
              avgForce: shots.reduce((acc, s) => acc + s.drawForce, 0) / shots.length,
              avgHeartRate: heartRate,
              feedbackHistory: [...feedbackHistory]
            };
            setArchives(prev => [newArchive, ...prev].slice(0, 20));
            setVoiceStatus("Session Archived");
          } else {
            setVoiceStatus("Nothing to Archive");
          }
        } else if (command.includes('replay')) {
          replayLastShot();
          setVoiceStatus("Replaying Last Shot");
        } else if (command.includes('clear')) {
          clearHistory();
          setVoiceStatus("History Cleared");
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        if (isListening) {
          recognitionRef.current.start();
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error("Failed to start recognition:", e);
      }
    } else if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, [isListening]);
  
  // Load persisted data on mount
  useEffect(() => {
    const savedData = localStorage.getItem('mamluk_training_history');
    const savedArchives = localStorage.getItem('mamluk_training_archives');
    
    if (savedData) {
      try {
        const { shots: savedShots, shotAnalysis: savedAnalysis, sessionTime: savedTime } = JSON.parse(savedData);
        if (savedShots) setShots(savedShots);
        if (savedTime) setSessionTime(savedTime);
        if (savedAnalysis) {
          setShotAnalysis(savedAnalysis);
          setIsPanelOpen(true);
        }
      } catch (e) {
        console.error("Failed to load training history:", e);
      }
    }

    if (savedArchives) {
      try {
        setArchives(JSON.parse(savedArchives));
      } catch (e) {
        console.error("Failed to load archives:", e);
      }
    }
  }, []);

  // Persist current session
  useEffect(() => {
    localStorage.setItem('mamluk_training_history', JSON.stringify({
      shots,
      shotAnalysis,
      sessionTime
    }));
  }, [shots, shotAnalysis, sessionTime]);

  // Persist archives
  useEffect(() => {
    localStorage.setItem('mamluk_training_archives', JSON.stringify(archives));
  }, [archives]);
  
  // Replay State
  const [isReplaying, setIsReplaying] = useState(false);
  const [currentReplayIndex, setCurrentReplayIndex] = useState<number>(-1);
  const [currentFrameIndex, setCurrentFrameIndex] = useState<number>(0);
  const [isReplayPaused, setIsReplayPaused] = useState(true);
  const [replaySpeed, setReplaySpeed] = useState(1);
  const frameBufferRef = useRef<Joint[][]>([]);
  const replayIntervalRef = useRef<any>(null);
  
  // Simulated user skeletal data
  const [userJoints, setUserJoints] = useState<Joint[]>(IDEAL_STANCE);
  const [alignmentScore, setAlignmentScore] = useState(98.4);

  // Frame Capture Loop
  useEffect(() => {
    let interval: any;
    if (isActive && !isReplaying) {
      interval = setInterval(() => {
        const driftedJoints = IDEAL_STANCE.map(joint => ({
          ...joint,
          x: joint.x + (Math.random() - 0.5) * 1.5,
          y: joint.y + (Math.random() - 0.5) * 1.5,
        }));
        
        frameBufferRef.current = [...frameBufferRef.current.slice(-29), driftedJoints];
        setUserJoints(driftedJoints);

        // Calculate alignment score based on drift
        const totalDrift = driftedJoints.reduce((acc, joint, i) => {
          const ideal = IDEAL_STANCE[i];
          const dist = Math.sqrt(Math.pow(joint.x - ideal.x, 2) + Math.pow(joint.y - ideal.y, 2));
          return acc + dist;
        }, 0);
        setAlignmentScore(Math.max(0, Math.min(100, 100 - (totalDrift * 0.8))));
      }, 100); // 10fps capture
    }
    return () => clearInterval(interval);
  }, [isActive, isReplaying]);

  // Replay Playback Loop
  useEffect(() => {
    if (isReplaying && !isReplayPaused && shots[currentReplayIndex]?.frames) {
      replayIntervalRef.current = setInterval(() => {
        setCurrentFrameIndex(prev => {
          const next = prev + 1;
          if (next >= shots[currentReplayIndex].frames.length) {
            return 0; // Loop replay
          }
          return next;
        });
      }, 100 / replaySpeed);
    } else {
      clearInterval(replayIntervalRef.current);
    }
    return () => clearInterval(replayIntervalRef.current);
  }, [isReplaying, isReplayPaused, currentReplayIndex, shots, replaySpeed]);

  useEffect(() => {
    let interval: any;
    if (isActive) {
      interval = setInterval(() => {
        setSessionTime(t => t + 1);
        setHeartRate(h => h + (Math.random() > 0.5 ? 1 : -1));
        setAccuracy(a => Math.min(100, Math.max(0, a + (Math.random() - 0.5) * 0.5)));
        
        // Simulate shots being fired
        if (Math.random() > 0.85) {
          const currentJoints = frameBufferRef.current[frameBufferRef.current.length - 1] || IDEAL_STANCE;
          const newShot: ShotData = {
            id: Date.now(),
            accuracy: accuracy + (Math.random() - 0.5) * 5,
            drawForce: drawForce + (Math.random() - 0.5) * 2,
            releaseTime: 120 + Math.random() * 150,
            drawAcceleration: 8 + Math.random() * 12,
            torque: 0.5 + Math.random() * 1.5,
            trajectoryDrift: Math.random() * 4,
            stability: 85 + (Math.random() - 0.5) * 10,
            joints: currentJoints,
            frames: [...frameBufferRef.current]
          };
          setShots(prev => [...prev.slice(-9), newShot]);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, accuracy, drawForce]);

  // Refs for stable access in intervals
  const metricsRef = useRef({ accuracy, heartRate, drawForce, sessionTime });
  const shotsRef = useRef(shots);

  useEffect(() => {
    metricsRef.current = { accuracy, heartRate, drawForce, sessionTime };
  }, [accuracy, heartRate, drawForce, sessionTime]);

  useEffect(() => {
    shotsRef.current = shots;
  }, [shots]);

  // AI Coaching Trigger
  useEffect(() => {
    let coachingInterval: any;
    if (isActive) {
      coachingInterval = setInterval(async () => {
        setIsCoachingLoading(true);
        const feedback = await getCoachingFeedback(
          metricsRef.current, 
          shotsRef.current.slice(-3)
        );
        setCoachingTip(feedback);
        setIsCoachingLoading(false);
      }, 20000);
    }
    return () => clearInterval(coachingInterval);
  }, [isActive]);

  const toggleVoice = () => {
    setIsListening(!isListening);
    setVoiceStatus(!isListening ? "Voice Commands Active" : "Voice Commands Disabled");
    setTimeout(() => setVoiceStatus(null), 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Skeleton connections for visualization
  const connections = CONNECTIONS;

  const analyzeShots = async (specificShots?: ShotData[], index?: number) => {
    const dataToAnalyze = specificShots || shots;
    if (dataToAnalyze.length === 0 || (!specificShots && dataToAnalyze.length < 3)) return;
    
    setIsAnalyzing(true);
    const analysis = await getShotAnalysis(dataToAnalyze);
    setShotAnalysis(analysis);
    setIsAnalyzing(false);
    setIsPanelOpen(true);
    
    // Auto-archive full session analysis
    if (!specificShots && dataToAnalyze.length >= 3) {
      const newArchive: SessionArchive = {
        id: `session-${Date.now()}`,
        timestamp: Date.now(),
        shots: [...dataToAnalyze],
        analysis: analysis,
        duration: sessionTime,
        avgAccuracy: dataToAnalyze.reduce((acc, s) => acc + s.accuracy, 0) / dataToAnalyze.length,
        avgForce: dataToAnalyze.reduce((acc, s) => acc + s.drawForce, 0) / dataToAnalyze.length,
        avgHeartRate: heartRate, // Simplified for now
        feedbackHistory: [...feedbackHistory]
      };
      setArchives(prev => [newArchive, ...prev].slice(0, 20)); // Keep last 20 sessions
    }

    if (index !== undefined) {
      setCurrentReplayIndex(index);
      setCurrentFrameIndex(0);
      setIsReplayPaused(false);
    }
  };

  const replayLastShot = () => {
    if (shots.length === 0) return;
    setIsReplaying(true);
    const lastIndex = shots.length - 1;
    analyzeShots([shots[lastIndex]], lastIndex);
  };

  const archiveSession = () => {
    if (shots.length === 0 || !shotAnalysis) {
      setVoiceStatus("No analysis to archive");
      return;
    }
    const newArchive: SessionArchive = {
      id: `session-${Date.now()}`,
      timestamp: Date.now(),
      shots: [...shots],
      analysis: shotAnalysis,
      duration: sessionTime,
      avgAccuracy: shots.reduce((acc, s) => acc + s.accuracy, 0) / shots.length,
      avgForce: shots.reduce((acc, s) => acc + s.drawForce, 0) / shots.length,
      avgHeartRate: heartRate,
      feedbackHistory: [...feedbackHistory]
    };
    setArchives(prev => [newArchive, ...prev].slice(0, 20));
    setVoiceStatus("Session Archived");
  };

  const endSession = () => {
    if (shots.length > 0 && shotAnalysis) {
      archiveSession();
    }
    setSessionTime(0);
    setShots([]);
    setShotAnalysis(null);
    setFeedbackHistory([]);
    setIsActive(false);
    setVoiceStatus("Session Ended");
  };

  const navigateReplay = (direction: 'prev' | 'next') => {
    if (!isReplaying || currentReplayIndex === -1) return;
    
    let newIndex = currentReplayIndex;
    if (direction === 'prev' && currentReplayIndex > 0) {
      newIndex--;
    } else if (direction === 'next' && currentReplayIndex < shots.length - 1) {
      newIndex++;
    }
    
    if (newIndex !== currentReplayIndex) {
      setCurrentReplayIndex(newIndex);
      analyzeShots([shots[newIndex]], newIndex);
    }
  };

  const clearHistory = () => {
    if (window.confirm("Clear all training history and archives?")) {
      setShots([]);
      setShotAnalysis(null);
      setArchives([]);
      setIsPanelOpen(false);
      setIsReplaying(false);
      setCurrentReplayIndex(-1);
      localStorage.removeItem('mamluk_training_history');
      localStorage.removeItem('mamluk_training_archives');
    }
  };

  const loadArchive = (archive: SessionArchive) => {
    setShots(archive.shots);
    setShotAnalysis(archive.analysis);
    setSessionTime(archive.duration);
    setIsPanelOpen(true);
    setIsHistoryOpen(false);
    setIsActive(false);
  };

  const deleteArchive = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Delete this archive record?")) {
      setArchives(prev => prev.filter(a => a.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-black text-on-surface overflow-y-auto relative font-tactical">
      {/* AR Camera Feed Placeholder */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMRGjdQ0QOfxh32FYZ8GaxZaXeR7vuFb2hyD5ea1-zTf3qRjm3SD8SHM-aL0XUsj53F3_DAaTvAaJiRj70xatK_-B36mkXyJ16zZ4cBcWmy_cODtOtEGsQLfy59ToeCROdSaSvHKqru_eNG0tB7r6CXZ7h92RfYSP_ssI8pLMQixIl7nKAj1FokzUqGEm1RH09tEfxnIKbL3ZI8ICQTCXB1C9A4XOemk1j0Z3BXQ8h6AAJbvAgpTldefHaNKw_hKerVmHgatNMmrE"
          className="w-full h-full object-cover opacity-60 grayscale"
          alt="Maidan Training Ground"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>
        
        {/* HUD Grid Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #f2ca50 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      {/* AR Stance Overlay Layer */}
      <div className="fixed inset-0 z-10 pointer-events-none flex items-center justify-center">
        <div className="relative w-full max-w-2xl aspect-[3/4] md:aspect-video">
          {/* Ideal Stance Ghost (Faded Primary) */}
          {overlaySettings.stanceLines && (
            <svg className="absolute inset-0 w-full h-full opacity-10">
              {connections.map(([fromId, toId], i) => {
                const from = IDEAL_STANCE.find(j => j.id === fromId)!;
                const to = IDEAL_STANCE.find(j => j.id === toId)!;
                return (
                  <line 
                    key={`ideal-${i}`}
                    x1={`${from.x}%`} y1={`${from.y}%`}
                    x2={`${to.x}%`} y2={`${to.y}%`}
                    stroke="var(--color-primary)"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>
          )}

          {/* User Stance Tracking (Active) */}
          <svg className="absolute inset-0 w-full h-full">
            {/* Connections */}
            {overlaySettings.stanceLines && (isReplaying ? connections : (visionData?.stanceLines || connections)).map((conn, i) => {
              let from, to;
              let isSignificantDrift = false;
              let isHighlighted = false;
              let color = 'var(--color-tertiary)';

              if (visionData && !isReplaying) {
                // Use real-time Vision Agent data
                const connection = conn as any;
                const fromPoint = visionData.skeletalPoints.find(p => p.id === connection.from);
                const toPoint = visionData.skeletalPoints.find(p => p.id === connection.to);
                if (!fromPoint || !toPoint) return null;
                from = { x: fromPoint.x * 100, y: fromPoint.y * 100 };
                to = { x: toPoint.x * 100, y: toPoint.y * 100 };
                color = connection.color || 'var(--color-tertiary)';
              } else {
                // Use simulated or replay data
                const [fromId, toId] = conn as string[];
                let joints = userJoints;
                if (isReplaying && currentReplayIndex !== -1) {
                  const shot = shots[currentReplayIndex];
                  joints = shot.frames ? shot.frames[currentFrameIndex] : shot.joints;
                }
                if (!joints) return null;
                const fromJoint = joints.find(j => j.id === fromId)!;
                const toJoint = joints.find(j => j.id === toId)!;
                from = { x: fromJoint.x, y: fromJoint.y };
                to = { x: toJoint.x, y: toJoint.y };

                const idealFrom = IDEAL_STANCE.find(j => j.id === fromId)!;
                const idealTo = IDEAL_STANCE.find(j => j.id === toId)!;
                const drift = Math.sqrt(Math.pow(from.x - idealFrom.x, 2) + Math.pow(from.y - idealFrom.y, 2)) +
                              Math.sqrt(Math.pow(to.x - idealTo.x, 2) + Math.pow(to.y - idealTo.y, 2));
                
                isSignificantDrift = drift > 3;
                isHighlighted = isReplaying && 
                                     shotAnalysis?.highlightJoints?.includes(fromId) && 
                                     shotAnalysis?.highlightJoints?.includes(toId);
                
                color = isHighlighted ? 'var(--color-primary)' : (isSignificantDrift ? 'var(--color-error)' : (isReplaying ? 'var(--color-primary)' : 'var(--color-tertiary)'));
              }

              return (
                <motion.line 
                  key={`user-${i}`}
                  initial={{ 
                    x1: `${from.x}%`, y1: `${from.y}%`,
                    x2: `${to.x}%`, y2: `${to.y}%`,
                    stroke: color,
                    strokeWidth: 3
                  }}
                  animate={{ 
                    x1: `${from.x}%`, y1: `${from.y}%`,
                    x2: `${to.x}%`, y2: `${to.y}%`,
                    stroke: isSignificantDrift && !isHighlighted ? ['var(--color-error)', 'rgba(255, 82, 82, 0.2)', 'var(--color-error)'] : color,
                    strokeWidth: isHighlighted ? 8 : (isSignificantDrift ? 6 : 3),
                  }}
                  transition={{
                    stroke: isSignificantDrift && !isHighlighted ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 },
                    strokeWidth: { duration: 0.3 },
                    default: { duration: 0.1 }
                  }}
                  className={isHighlighted ? "drop-shadow-[0_0_12px_#f2ca50]" : "drop-shadow-[0_0_8px_rgba(88,231,170,0.4)]"}
                />
              );
            })}

            {/* Joint Points */}
            {overlaySettings.skeletalPoints && (visionData ? visionData.skeletalPoints : (() => {
              let joints = userJoints;
              if (isReplaying && currentReplayIndex !== -1) {
                const shot = shots[currentReplayIndex];
                joints = shot.frames ? shot.frames[currentFrameIndex] : shot.joints;
              }
              return joints;
            })())?.map((joint: any, i: number) => {
              if (!joint) return null;
              
              let x, y, id;
              let isHighlighted = false;
              let color = 'var(--color-tertiary)';
              let drift = 0;

              if (visionData && !isReplaying) {
                x = joint.x * 100;
                y = joint.y * 100;
                id = joint.id;
              } else {
                x = joint.x;
                y = joint.y;
                id = joint.id;
                const ideal = IDEAL_STANCE[i];
                if (ideal) {
                  drift = Math.sqrt(Math.pow(x - ideal.x, 2) + Math.pow(y - ideal.y, 2));
                }
                isHighlighted = isReplaying && shotAnalysis?.highlightJoints?.includes(id);
                color = isHighlighted 
                  ? 'var(--color-primary)' 
                  : (drift > 2 ? 'var(--color-error)' : (isReplaying ? 'var(--color-primary)' : 'var(--color-tertiary)'));
              }

              return (
                <g key={id}>
                  {/* Highlight Pulse Effect */}
                  {isHighlighted && (
                    <motion.circle
                      initial={{ cx: `${x}%`, cy: `${y}%`, r: 4, opacity: 0.8, fill: 'var(--color-primary)' }}
                      animate={{ 
                        r: [4, 12, 4],
                        opacity: [0.8, 0, 0.8]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                  
                  <motion.circle 
                    initial={{ cx: `${x}%`, cy: `${y}%`, fill: 'var(--color-tertiary)' }}
                    animate={{ 
                      cx: `${x}%`, 
                      cy: `${y}%`, 
                      fill: color,
                      r: isHighlighted ? 6 : 4
                    }}
                    className={isHighlighted ? "drop-shadow-[0_0_15px_#f2ca50]" : "drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"}
                  />
                  
                  {overlaySettings.tacticalLabels && isHighlighted && (
                    <motion.text
                      animate={{ x: `${x + 3}%`, y: `${y - 3}%` }}
                      className="text-[9px] font-bold fill-primary uppercase tracking-widest drop-shadow-md"
                    >
                      Critical Point
                    </motion.text>
                  )}

                  {overlaySettings.tacticalLabels && drift > 3 && !isHighlighted && (
                    <motion.text
                      animate={{ x: `${x + 2}%`, y: `${y - 2}%` }}
                      className="text-[8px] font-bold fill-error uppercase tracking-tighter"
                    >
                      Deviate
                    </motion.text>
                  )}
                </g>
              );
            })}

            {/* Tactical Labels from Vision Agent */}
            {overlaySettings.tacticalLabels && visionData && !isReplaying && visionData.tacticalLabels.map((label, i) => (
              <motion.text
                key={`vision-label-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, x: `${label.x * 100}%`, y: `${label.y * 100}%` }}
                className="text-[10px] font-bold uppercase tracking-[0.2em] drop-shadow-lg"
                style={{ fill: label.color }}
              >
                {label.text}
              </motion.text>
            ))}

            {/* Trajectory Visualization */}
            {overlaySettings.trajectory && (() => {
              if (visionData && !isReplaying && visionData.trajectory.length > 1) {
                return (
                  <motion.polyline
                    points={visionData.trajectory.map(p => `${p.x * 100},${p.y * 100}`).join(' ')}
                    fill="none"
                    stroke="var(--color-tertiary)"
                    strokeWidth="2"
                    className="drop-shadow-[0_0_10px_#58e7aa]"
                  />
                );
              }

              let joints = userJoints;
              if (isReplaying && currentReplayIndex !== -1) {
                const shot = shots[currentReplayIndex];
                joints = shot.frames ? shot.frames[currentFrameIndex] : shot.joints;
              }
              if (!joints) return null;
              
              const bowWrist = joints.find(j => j.id === 'wrist_l');
              const drawWrist = joints.find(j => j.id === 'wrist_r');
              
              if (!bowWrist || !drawWrist) return null;
              
              // Calculate vector from draw wrist to bow wrist (arrow direction)
              const dx = bowWrist.x - drawWrist.x;
              const dy = bowWrist.y - drawWrist.y;
              const length = Math.sqrt(dx * dx + dy * dy);
              const ux = dx / length;
              const uy = dy / length;
              
              // Predicted path (straight line from bow wrist)
              const predX2 = bowWrist.x + ux * 40;
              const predY2 = bowWrist.y + uy * 40;
              
              // Actual path (simulated with some noise/drift)
              const actualX2 = bowWrist.x + (ux + (Math.random() - 0.5) * 0.1) * 35;
              const actualY2 = bowWrist.y + (uy + (Math.random() - 0.5) * 0.1) * 35;
              
              return (
                <g>
                  {/* Predicted Trajectory */}
                  <motion.line
                    initial={{ x1: `${bowWrist.x}%`, y1: `${bowWrist.y}%`, x2: `${bowWrist.x}%`, y2: `${bowWrist.y}%` }}
                    animate={{ x1: `${bowWrist.x}%`, y1: `${bowWrist.y}%`, x2: `${predX2}%`, y2: `${predY2}%` }}
                    stroke="var(--color-primary)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    opacity="0.4"
                  />
                  {/* Actual Trajectory (Simulated) */}
                  <motion.line
                    initial={{ x1: `${bowWrist.x}%`, y1: `${bowWrist.y}%`, x2: `${bowWrist.x}%`, y2: `${bowWrist.y}%` }}
                    animate={{ x1: `${bowWrist.x}%`, y1: `${bowWrist.y}%`, x2: `${actualX2}%`, y2: `${actualY2}%` }}
                    stroke="var(--color-tertiary)"
                    strokeWidth="2"
                    className="drop-shadow-[0_0_10px_#58e7aa]"
                  />
                  {overlaySettings.tacticalLabels && (
                    <text x={`${predX2}%`} y={`${predY2}%`} className="text-[7px] fill-primary/60 font-bold uppercase tracking-widest">Predicted</text>
                  )}
                </g>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Top HUD Bar */}
      <header className="fixed top-0 w-full z-40 flex justify-between items-center px-6 py-4 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-2 bg-surface-bright/20 backdrop-blur-xl rounded-lg border border-white/10 hover:bg-surface-bright/40 transition-colors">
            <ChevronLeft className="w-5 h-5 text-primary" />
          </Link>
          <div className="flex flex-col">
            <span className="text-[10px] text-primary/60 uppercase tracking-[0.3em] font-bold">Maidan HUD</span>
            <span className="text-sm font-bold text-on-surface tracking-widest uppercase">Tactical Session_042</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-bright/20 backdrop-blur-xl rounded-lg border border-white/10">
            <div className={`w-2 h-2 rounded-full ${isVisionConnected ? 'bg-tertiary animate-pulse shadow-[0_0_8px_#58e7aa]' : 'bg-error/50'}`}></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface/80">
              Vision Agent: {isVisionConnected ? 'Online' : 'Offline'}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-primary/60 uppercase tracking-widest">Session Time</span>
            <span className="text-xl font-bold text-primary tabular-nums">{formatTime(sessionTime)}</span>
          </div>
          <div className="h-10 w-[1px] bg-white/10"></div>
          <button 
            onClick={() => setIsListening(!isListening)}
            className={`p-2 backdrop-blur-xl rounded-lg border transition-all ${
              isListening 
                ? 'bg-primary/20 border-primary shadow-[0_0_15px_rgba(242,202,80,0.3)]' 
                : 'bg-surface-bright/20 border-white/10 hover:bg-surface-bright/40'
            }`}
            title="Voice Commands"
          >
            <Mic className={`w-5 h-5 ${isListening ? 'text-primary animate-pulse' : 'text-primary/60'}`} />
          </button>
          <button 
            onClick={() => setIsHistoryOpen(true)}
            className="p-2 bg-surface-bright/20 backdrop-blur-xl rounded-lg border border-white/10 hover:bg-surface-bright/40 transition-colors"
            title="Maidan Archives"
          >
            <History className="w-5 h-5 text-primary" />
          </button>
          <button 
            onClick={() => setOverlaySettings(prev => ({ ...prev, showSettings: !prev.showSettings }))}
            className={`p-2 backdrop-blur-xl rounded-lg border transition-all ${
              overlaySettings.showSettings 
                ? 'bg-primary/20 border-primary shadow-[0_0_15px_rgba(242,202,80,0.3)]' 
                : 'bg-surface-bright/20 border-white/10 hover:bg-surface-bright/40'
            }`}
            title="AR Overlay Settings"
          >
            <Settings className="w-5 h-5 text-primary" />
          </button>
          <button 
            onClick={endSession}
            className="p-2 bg-tertiary/20 backdrop-blur-xl rounded-lg border border-tertiary/40 hover:bg-tertiary/40 transition-colors"
            title="End & Archive Session"
          >
            <CheckCircle2 className="w-5 h-5 text-tertiary" />
          </button>
        </div>
      </header>

      {/* Side Data Strip (Desktop Only) */}
      <aside className="hidden lg:flex fixed left-0 top-32 bottom-32 w-16 bg-neutral-950/40 backdrop-blur-md border-r border-primary/10 flex-col items-center justify-center gap-8 py-6 z-40">
        <div className="rotate-[-90deg] whitespace-nowrap text-[10px] font-bold tracking-[0.4em] text-primary/40 uppercase">System: Active_Maidan_V4</div>
        <div className="h-24 w-px bg-primary/20"></div>
        <div className="flex flex-col gap-6">
          <Settings2 className="w-5 h-5 text-primary/30 hover:text-primary transition-colors cursor-pointer" onClick={() => setOverlaySettings(prev => ({ ...prev, showSettings: !prev.showSettings }))} />
          <Target className="w-5 h-5 text-primary/30 hover:text-primary transition-colors cursor-pointer" />
          <Mic className="w-5 h-5 text-primary/30 hover:text-primary transition-colors cursor-pointer" onClick={toggleVoice} />
        </div>
      </aside>

      {/* Floating Tactical Nudge */}
      <AnimatePresence>
        {isActive && !isPanelOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '-50%', y: 20 }}
            animate={{ opacity: 1, x: '-50%', y: 0 }}
            exit={{ opacity: 0, x: '-50%', y: 20 }}
            className="fixed left-1/2 -translate-x-1/2 top-48 z-20 flex flex-col items-center pointer-events-none"
          >
            <div className="bg-error/10 border border-error/30 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-3 animate-bounce shadow-[0_0_20px_rgba(255,180,171,0.2)]">
              <AlertCircle className="w-4 h-4 text-error" />
              <span className="text-error font-headline font-bold text-xs uppercase tracking-widest">Raise Elbow 15°</span>
            </div>
            <div className="w-px h-16 bg-gradient-to-b from-error/50 to-transparent"></div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main HUD Content */}
      <div className="relative z-20 min-h-screen flex flex-col justify-between p-6 pt-24 pb-48">
        {/* Left Stats Panel */}
        <div className="flex flex-col gap-4 w-64">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="glass-panel p-4 rounded-xl border-l-4 border-primary"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-primary/60 uppercase tracking-widest">Sakinah Sync</span>
              <Activity className="w-4 h-4 text-primary animate-pulse" />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-on-surface tabular-nums">{heartRate}</span>
              <span className="text-xs text-on-surface-variant font-bold mb-1">BPM</span>
              <div className="ml-auto flex items-center text-tertiary text-[10px] font-bold">
                <ArrowDownRight className="w-3 h-3" />
                <span>STABLE</span>
              </div>
            </div>
            <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                animate={{ width: `${(heartRate / 180) * 100}%` }}
              ></motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-4 rounded-xl border-l-4 border-tertiary"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-tertiary/60 uppercase tracking-widest">Alignment</span>
              <Scan className="w-4 h-4 text-tertiary" />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-on-surface tabular-nums">{alignmentScore.toFixed(1)}</span>
              <span className="text-xs text-on-surface-variant font-bold mb-1">%</span>
              <div className="ml-auto flex items-center text-tertiary text-[10px] font-bold">
                <ArrowUpRight className="w-3 h-3" />
                <span>SYNCED</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-4 rounded-xl border-l-4 border-primary-container"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-primary-container/60 uppercase tracking-widest">Draw Force</span>
              <Zap className="w-4 h-4 text-primary-container" />
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-on-surface tabular-nums">{drawForce}</span>
              <span className="text-xs text-on-surface-variant font-bold mb-1">LBS</span>
            </div>
          </motion.div>

          {/* Shot Accuracy History Chart */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass-panel p-4 rounded-xl border border-white/5"
          >
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Shot Accuracy History</span>
              <BarChart3 className="w-3 h-3 text-primary" />
            </div>
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    hide 
                  />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(0,0,0,0.9)', 
                      border: '1px solid rgba(242,202,80,0.2)', 
                      borderRadius: '8px', 
                      fontSize: '9px',
                      padding: '8px'
                    }}
                    itemStyle={{ padding: '2px 0' }}
                    cursor={{ stroke: 'rgba(242,202,80,0.2)', strokeWidth: 1 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="accuracy" 
                    stroke="var(--color-primary)" 
                    strokeWidth={2} 
                    dot={{ r: 2, fill: 'var(--color-primary)', strokeWidth: 0 }}
                    activeDot={{ r: 4, strokeWidth: 0 }}
                    name="Accuracy %" 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Center Reticle / AR View */}
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-80 h-80">
            {/* Reticle Circles */}
            <div className="absolute inset-0 border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-4 border border-primary/10 rounded-full border-dashed animate-[spin_15s_linear_infinite_reverse]"></div>
            <div className="absolute inset-12 border-2 border-primary/30 rounded-full flex items-center justify-center">
              <div className="w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_#f2ca50]"></div>
            </div>

            {/* Crosshairs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-8 bg-primary/40"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-8 bg-primary/40"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-primary/40"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-primary/40"></div>

            {/* Tactical Labels */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-[10px] text-primary font-bold tracking-[0.4em] uppercase whitespace-nowrap">
              {isReplaying ? `Replay Mode: Shot ${currentReplayIndex + 1}/${shots.length}` : "Target Acquisition Active"}
            </div>
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-tertiary text-[10px] font-bold tracking-[0.2em] uppercase whitespace-nowrap">
                <div className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></div>
                Symmetry Locked
              </div>
              <AnimatePresence mode="wait">
                {voiceStatus ? (
                  <motion.div
                    key="status"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] text-primary font-bold uppercase tracking-widest bg-primary/20 px-3 py-1 rounded-full border border-primary/30"
                  >
                    {voiceStatus}
                  </motion.div>
                ) : lastCommand && isListening && (
                  <motion.div
                    key="command"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[8px] text-primary/60 font-bold uppercase tracking-widest italic"
                  >
                    Voice: "{lastCommand}"
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right HUD Panel */}
        <div className="absolute right-6 top-24 flex flex-col gap-4 w-64 items-end">
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="glass-panel p-4 rounded-xl border-r-4 border-primary text-right"
          >
            <span className="text-[10px] text-primary/60 uppercase tracking-widest block mb-2">Wind Vector</span>
            <div className="flex items-center justify-end gap-3">
              <Wind className="w-6 h-6 text-primary" />
              <div>
                <div className="text-xl font-bold text-on-surface">4.2 <span className="text-xs font-normal">m/s</span></div>
                <div className="text-[10px] text-on-surface-variant font-bold">NW 312°</div>
              </div>
            </div>
          </motion.div>

          {/* AI Master Silhouette Miniature */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-2 rounded-xl border border-primary/10 overflow-hidden relative w-32 aspect-square"
          >
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNM_h8XgAKjCyOgj6SY1HUTPxyHLpV7b0cyOWf9DpMw8xNpRUn5SUW0mNdU9JM-AX54G1kAJMR_IptfTJUTaARmHad7XjPjIVL-x3MpbOrg7nY-ht_OhesQxUhv25zwUaBS2J6fdqtoDqai5tVdS73Fi42mkU6BrqKYCrgI1jYGZ1UQemAtIPvTsj5NOlCYyyA4Q-p28mjIMKmlIMIhFmz1XptobR8bgrfisTtgfs0C9XM_KC7uBSNqALoB3OtbSE0r7tbWastq9w"
              className="w-full h-full object-contain opacity-40 mix-blend-screen"
              alt="Master Silhouette"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/5 animate-pulse"></div>
            <div className="absolute top-1 left-1 text-[8px] text-primary/60 font-bold uppercase">Master Overlay</div>
          </motion.div>

          {/* AI Master's Guidance Overlay */}
          <AnimatePresence>
            {coachingTip && (
              <motion.div
                initial={{ x: 50, opacity: 0, scale: 0.9 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={{ x: 50, opacity: 0, scale: 0.9 }}
                className="glass-panel p-4 rounded-xl border-r-4 border-tertiary text-right w-64 mt-4 shadow-[0_0_30px_rgba(88,231,170,0.1)]"
              >
                <div className="flex items-center justify-end gap-2 mb-2">
                  <span className="text-[10px] text-tertiary font-bold uppercase tracking-widest">Master's Guidance</span>
                  <Sparkles className="w-3 h-3 text-tertiary" />
                </div>
                <p className="text-sm font-bold text-on-surface leading-snug italic">
                  "{coachingTip.tip}"
                </p>
                
                {/* Feedback Input */}
                <div className="mt-3 pt-3 border-t border-tertiary/10">
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={tipFeedback}
                      onChange={(e) => setTipFeedback(e.target.value)}
                      placeholder="Feedback on this tip..."
                      className="bg-black/40 border border-tertiary/20 rounded-lg px-2 py-1 text-[9px] text-on-surface w-full focus:outline-none focus:border-tertiary/50"
                    />
                    <button 
                      onClick={() => {
                        if (!tipFeedback.trim()) return;
                        setFeedbackHistory(prev => [...prev, { tip: coachingTip.tip, feedback: tipFeedback }]);
                        setTipFeedback('');
                        setVoiceStatus("Feedback Recorded");
                      }}
                      className="p-1 bg-tertiary/20 rounded-lg border border-tertiary/40 hover:bg-tertiary/40 transition-colors"
                    >
                      <CheckCircle2 className="w-3 h-3 text-tertiary" />
                    </button>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-end gap-1">
                  <div className="h-1 w-8 bg-tertiary/20 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-tertiary"
                      initial={{ width: "100%" }}
                      animate={{ width: "0%" }}
                      transition={{ duration: 15, ease: "linear" }}
                    />
                  </div>
                  <span className="text-[8px] text-on-surface-variant uppercase font-bold">{coachingTip.category}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom HUD Notifications */}
        <div className="flex flex-col items-center gap-4">
          {/* AR Overlay Settings Panel */}
          <AnimatePresence>
            {overlaySettings.showSettings && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                className="glass-panel p-5 rounded-2xl border border-primary/30 flex flex-col gap-4 mb-4 shadow-[0_0_40px_rgba(242,202,80,0.15)] backdrop-blur-2xl"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-2">
                    <Scan className="w-3 h-3 text-primary" />
                    <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Tactical Overlay Configurator</span>
                  </div>
                  <button 
                    onClick={() => setOverlaySettings(prev => ({ ...prev, showSettings: false }))}
                    className="p-1 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X className="w-3 h-3 text-on-surface-variant" />
                  </button>
                </div>
                <div className="flex gap-6">
                  {[
                    { id: 'stanceLines', label: 'Stance Lines', icon: Shield },
                    { id: 'skeletalPoints', label: 'Joints', icon: Activity },
                    { id: 'tacticalLabels', label: 'Labels', icon: Info },
                    { id: 'trajectory', label: 'Trajectory', icon: Wind }
                  ].map((setting) => (
                    <button
                      key={setting.id}
                      onClick={() => setOverlaySettings(prev => ({ ...prev, [setting.id]: !prev[setting.id as keyof typeof prev] }))}
                      className={`flex flex-col items-center gap-2 p-2 rounded-xl transition-all group ${
                        overlaySettings[setting.id as keyof typeof overlaySettings] 
                          ? 'text-primary' 
                          : 'text-on-surface-variant opacity-40 hover:opacity-70'
                      }`}
                    >
                      <div className={`p-2 rounded-lg border transition-all ${
                        overlaySettings[setting.id as keyof typeof overlaySettings] 
                          ? 'bg-primary/20 border-primary shadow-[0_0_10px_rgba(242,202,80,0.2)]' 
                          : 'bg-white/5 border-white/10'
                      }`}>
                        <setting.icon className="w-5 h-5" />
                      </div>
                      <span className="text-[8px] font-bold uppercase tracking-widest">{setting.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {voiceStatus && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                className="bg-primary text-on-primary px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(242,202,80,0.4)] mb-4"
              >
                {voiceStatus}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {shots.length > 0 && !isPanelOpen && (
              <div className="flex gap-4">
                {shots.length >= 3 && (
                  <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    onClick={() => analyzeShots()}
                    disabled={isAnalyzing}
                    className="bg-tertiary/20 backdrop-blur-md border border-tertiary/40 px-6 py-2 rounded-full flex items-center gap-2 text-[10px] font-bold text-tertiary uppercase tracking-widest hover:bg-tertiary/30 transition-all disabled:opacity-50"
                  >
                    {isAnalyzing ? (
                      <Activity className="w-3 h-3 animate-spin" />
                    ) : (
                      <TrendingUp className="w-3 h-3" />
                    )}
                    Analyze Last {shots.length} Shots
                  </motion.button>
                )}
                
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  onClick={replayLastShot}
                  disabled={isAnalyzing}
                  className="bg-primary/20 backdrop-blur-md border border-primary/40 px-6 py-2 rounded-full flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest hover:bg-primary/30 transition-all disabled:opacity-50"
                >
                  <RotateCcw className="w-3 h-3" />
                  Replay Last Shot
                </motion.button>
              </div>
            )}
          </AnimatePresence>

          {/* Collapsible Shot Analysis Panel */}
          <AnimatePresence>
            {isPanelOpen && shotAnalysis && (
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="glass-panel w-full max-w-2xl p-6 rounded-t-3xl border-t-4 border-tertiary shadow-[0_-20px_50px_rgba(88,231,170,0.15)] relative"
              >
                <button 
                  onClick={() => {
                    setIsPanelOpen(false);
                    setIsReplaying(false);
                    setCurrentReplayIndex(-1);
                  }}
                  className="absolute top-4 right-4 p-2 text-on-surface-variant hover:text-on-surface"
                >
                  <ChevronLeft className="w-5 h-5 rotate-270" />
                </button>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-tertiary/20 flex items-center justify-center border border-tertiary/30">
                    <Trophy className="w-8 h-8 text-tertiary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface uppercase tracking-widest">Tactical Shot Analysis</h3>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-32 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-tertiary"
                            initial={{ width: 0 }}
                            animate={{ width: `${shotAnalysis.score}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-tertiary">{shotAnalysis.score}/100</span>
                      </div>
                      
                      {isReplaying && (
                        <div className="flex items-center gap-2 ml-4">
                          <button 
                            onClick={() => navigateReplay('prev')}
                            disabled={currentReplayIndex <= 0 || isAnalyzing}
                            className="p-1 bg-white/5 border border-white/10 rounded hover:bg-white/10 disabled:opacity-30 transition-all"
                          >
                            <SkipBack className="w-4 h-4 text-primary" />
                          </button>
                          <span className="text-[10px] font-bold text-primary-container uppercase tracking-tighter">
                            Shot {currentReplayIndex + 1}
                          </span>
                          <button 
                            onClick={() => navigateReplay('next')}
                            disabled={currentReplayIndex >= shots.length - 1 || isAnalyzing}
                            className="p-1 bg-white/5 border border-white/10 rounded hover:bg-white/10 disabled:opacity-30 transition-all"
                          >
                            <SkipForward className="w-4 h-4 text-primary" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Granular Replay Controls */}
                {isReplaying && shots[currentReplayIndex]?.frames && (
                  <div className="mb-6 p-4 bg-primary/5 rounded-2xl border border-primary/20">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => setIsReplayPaused(!isReplayPaused)}
                          className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary hover:bg-primary/30 transition-all"
                        >
                          {isReplayPaused ? <Play className="w-4 h-4 fill-current ml-0.5" /> : <Pause className="w-4 h-4 fill-current" />}
                        </button>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Frame-by-Frame Scrubbing</span>
                          <span className="text-[8px] text-on-surface-variant uppercase">Advance or rewind to inspect technique</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => {
                            setIsReplayPaused(true);
                            setCurrentFrameIndex(prev => Math.max(0, prev - 1));
                          }}
                          className="p-1.5 bg-white/5 border border-white/10 rounded hover:bg-white/10 transition-all"
                          title="Previous Frame"
                        >
                          <ChevronLeft className="w-3 h-3 text-primary" />
                        </button>
                        <span className="text-[10px] font-mono text-primary w-12 text-center">
                          {currentFrameIndex + 1} / {shots[currentReplayIndex].frames.length}
                        </span>
                        <button 
                          onClick={() => {
                            setIsReplayPaused(true);
                            setCurrentFrameIndex(prev => Math.min(shots[currentReplayIndex].frames.length - 1, prev + 1));
                          }}
                          className="p-1.5 bg-white/5 border border-white/10 rounded hover:bg-white/10 transition-all"
                          title="Next Frame"
                        >
                          <ChevronRight className="w-3 h-3 text-primary" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="relative h-8 flex items-center">
                      <input 
                        type="range" 
                        min="0" 
                        max={shots[currentReplayIndex].frames.length - 1} 
                        value={currentFrameIndex}
                        onChange={(e) => {
                          setIsReplayPaused(true);
                          setCurrentFrameIndex(parseInt(e.target.value));
                        }}
                        className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-primary"
                      />
                      <div className="absolute inset-0 pointer-events-none flex justify-between items-center px-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div key={i} className="w-[1px] h-2 bg-white/20"></div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-[10px] text-primary/60 font-bold uppercase tracking-widest">Playback Speed</span>
                      <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
                        {[0.25, 0.5, 1, 2].map((speed) => (
                          <button
                            key={speed}
                            onClick={() => setReplaySpeed(speed)}
                            className={`px-3 py-1 text-[10px] font-mono rounded transition-all ${
                              replaySpeed === speed 
                                ? 'bg-primary text-on-primary shadow-[0_0_10px_rgba(242,202,80,0.3)]' 
                                : 'text-on-surface-variant hover:text-primary'
                            }`}
                          >
                            {speed}x
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-1">
                      <Zap className="w-3 h-3 text-primary" />
                      <span className="text-[10px] text-primary font-bold uppercase">Release</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{shotAnalysis.release}</p>
                    {shots[currentReplayIndex] && (
                      <div className="mt-2 pt-2 border-t border-white/5 flex justify-between items-center">
                        <span className="text-[8px] text-on-surface-variant uppercase">Time</span>
                        <span className="text-[10px] font-mono text-primary">{shots[currentReplayIndex].releaseTime.toFixed(0)}ms</span>
                      </div>
                    )}
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-1">
                      <Activity className="w-3 h-3 text-tertiary" />
                      <span className="text-[10px] text-tertiary font-bold uppercase">Follow-Through</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{shotAnalysis.followThrough}</p>
                    {shots[currentReplayIndex] && (
                      <div className="mt-2 pt-2 border-t border-white/5 flex justify-between items-center">
                        <span className="text-[8px] text-on-surface-variant uppercase">Accel</span>
                        <span className="text-[10px] font-mono text-tertiary">{shots[currentReplayIndex].drawAcceleration.toFixed(1)}m/s²</span>
                      </div>
                    )}
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-1">
                      <Wind className="w-3 h-3 text-primary-container" />
                      <span className="text-[10px] text-primary-container font-bold uppercase">Trajectory</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{shotAnalysis.trajectory}</p>
                    {shots[currentReplayIndex] && (
                      <div className="mt-2 pt-2 border-t border-white/5 flex justify-between items-center">
                        <span className="text-[8px] text-on-surface-variant uppercase">Torque</span>
                        <span className="text-[10px] font-mono text-primary-container">{shots[currentReplayIndex].torque.toFixed(2)}Nm</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Interactive Shot Metrics Chart */}
                <div className="mt-4 w-full">
                  <div className="h-40 w-full mb-6 bg-white/5 rounded-xl border border-white/10 p-2 overflow-hidden">
                    <div className="flex items-center justify-between mb-2 px-2">
                      <span className="text-[8px] text-on-surface-variant uppercase font-bold tracking-widest">Shot Performance Trends</span>
                      <div className="flex gap-2">
                        <div className="flex items-center gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                          <span className="text-[7px] text-on-surface-variant uppercase">Acc</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-tertiary"></div>
                          <span className="text-[7px] text-on-surface-variant uppercase">Force</span>
                        </div>
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height="100%" debounce={50}>
                      <LineChart data={shots}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="id" hide />
                        <YAxis yAxisId="left" hide domain={['dataMin - 5', 'dataMax + 5']} />
                        <YAxis yAxisId="right" orientation="right" hide domain={['dataMin - 20', 'dataMax + 20']} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(0,0,0,0.9)', 
                            border: '1px solid rgba(242,202,80,0.2)', 
                            borderRadius: '8px', 
                            fontSize: '9px',
                            padding: '8px'
                          }}
                          itemStyle={{ padding: '2px 0' }}
                          cursor={{ stroke: 'rgba(242,202,80,0.2)', strokeWidth: 1 }}
                        />
                        <Line 
                          yAxisId="left"
                          type="monotone" 
                          dataKey="accuracy" 
                          stroke="var(--color-primary)" 
                          strokeWidth={2} 
                          dot={{ r: 3, fill: 'var(--color-primary)', strokeWidth: 0 }} 
                          activeDot={{ r: 5, strokeWidth: 0 }}
                          name="Accuracy %" 
                        />
                        <Line 
                          yAxisId="left"
                          type="monotone" 
                          dataKey="drawForce" 
                          stroke="var(--color-tertiary)" 
                          strokeWidth={2} 
                          dot={{ r: 3, fill: 'var(--color-tertiary)', strokeWidth: 0 }} 
                          activeDot={{ r: 5, strokeWidth: 0 }}
                          name="Force (lbs)" 
                        />
                        <Line 
                          yAxisId="right"
                          type="monotone" 
                          dataKey="releaseTime" 
                          stroke="#ff5252" 
                          strokeWidth={1} 
                          strokeDasharray="4 4"
                          dot={{ r: 2, fill: '#ff5252', strokeWidth: 0 }} 
                          name="Release (ms)" 
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="p-4 bg-tertiary/5 rounded-xl border border-tertiary/20 italic text-sm text-center text-on-surface mb-6">
                  "{shotAnalysis.summary}"
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <Link 
                    to="/analysis"
                    className="flex items-center justify-center gap-2 p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary font-bold text-xs uppercase tracking-widest hover:bg-primary/20 transition-all"
                  >
                    <BarChart3 className="w-4 h-4" />
                    Full Analysis
                  </Link>
                  <button 
                    onClick={archiveSession}
                    className="flex items-center justify-center gap-2 p-3 bg-tertiary/10 border border-tertiary/20 rounded-xl text-tertiary font-bold text-xs uppercase tracking-widest hover:bg-tertiary/20 transition-all"
                  >
                    <Database className="w-4 h-4" />
                    Archive
                  </button>
                  <Link 
                    to="/caravan/tribute"
                    className="flex items-center justify-center gap-2 p-3 bg-surface-bright/10 border border-white/10 rounded-xl text-on-surface font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
                  >
                    <Share className="w-4 h-4" />
                    Share
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Session Comparison Modal */}
          <AnimatePresence>
            {isComparing && compareSessions.length === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
              >
                <div className="glass-panel w-full max-w-4xl rounded-3xl border border-primary/30 overflow-hidden flex flex-col max-h-[90vh]">
                  <div className="p-6 border-b border-white/10 flex justify-between items-center bg-primary/5">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-6 h-6 text-primary" />
                      <h2 className="text-xl font-bold text-on-surface uppercase tracking-widest">Tactical Comparison</h2>
                    </div>
                    <button 
                      onClick={() => setIsComparing(false)}
                      className="p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                      <X className="w-6 h-6 text-on-surface-variant" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-6">
                    <div className="grid grid-cols-2 gap-8">
                      {compareSessions.map((sessionId, idx) => {
                        const session = archives.find(a => a.id === sessionId);
                        if (!session) return null;
                        return (
                          <div key={sessionId} className="space-y-6">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                              <div className="text-[10px] text-primary font-bold uppercase tracking-widest mb-1">Session {idx + 1}</div>
                              <div className="text-lg font-bold text-on-surface">{new Date(session.timestamp).toLocaleDateString()}</div>
                              <div className="text-xs text-on-surface-variant">{new Date(session.timestamp).toLocaleTimeString()}</div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              {[
                                { label: 'Avg Accuracy', value: `${session.avgAccuracy.toFixed(1)}%`, color: 'text-primary' },
                                { label: 'Avg Force', value: session.avgForce.toFixed(1), color: 'text-tertiary' },
                                { label: 'Avg Sakinah', value: `${session.avgHeartRate || '--'} BPM`, color: 'text-primary' },
                                { label: 'Total Shots', value: session.shots.length, color: 'text-primary-container' },
                                { label: 'Duration', value: `${Math.floor(session.duration / 60)}m ${session.duration % 60}s`, color: 'text-on-surface' }
                              ].map((stat) => (
                                <div key={stat.label} className="p-3 bg-black/40 rounded-xl border border-white/5">
                                  <div className="text-[8px] text-on-surface-variant uppercase font-bold mb-1">{stat.label}</div>
                                  <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                                </div>
                              ))}
                            </div>

                            {session.feedbackHistory && session.feedbackHistory.length > 0 && (
                              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="text-[10px] text-tertiary font-bold uppercase tracking-widest mb-2">Coaching Feedback</div>
                                <div className="space-y-2">
                                  {session.feedbackHistory.slice(0, 2).map((f, i) => (
                                    <div key={i} className="text-[10px] border-l border-tertiary/30 pl-2">
                                      <div className="text-on-surface-variant italic">"{f.tip}"</div>
                                      <div className="text-tertiary mt-1 font-bold">→ {f.feedback}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                              <div className="text-[10px] text-primary font-bold uppercase tracking-widest mb-2">Tactical Summary</div>
                              <p className="text-xs text-on-surface-variant leading-relaxed italic">"{session.analysis.summary}"</p>
                            </div>

                            <div className="h-48 w-full bg-black/40 rounded-2xl border border-white/5 p-4">
                              <div className="text-[8px] text-on-surface-variant uppercase font-bold mb-4">Shot Accuracy Trend</div>
                              <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={session.shots}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                  <XAxis dataKey="id" hide />
                                  <YAxis hide domain={[0, 100]} />
                                  <Line type="monotone" dataKey="accuracy" stroke={idx === 0 ? "var(--color-primary)" : "var(--color-tertiary)"} strokeWidth={2} dot={false} />
                                </LineChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {!isActive && !isPanelOpen && !isHistoryOpen && (
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                className="bg-primary/10 backdrop-blur-md border border-primary/30 px-6 py-3 rounded-full flex items-center gap-3 shadow-[0_0_30px_rgba(242,202,80,0.1)]"
              >
                <Info className="w-5 h-5 text-primary" />
                <span className="text-xs font-bold text-primary tracking-widest uppercase">System Ready. Awaiting Archer Engagement.</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Archives Modal */}
          <AnimatePresence>
            {isHistoryOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
              >
                <div className="glass-panel w-full max-w-lg rounded-3xl border border-primary/20 overflow-hidden flex flex-col max-h-[80vh]">
                  <div className="p-6 border-b border-white/10 flex justify-between items-center bg-primary/5">
                    <div className="flex items-center gap-3">
                      <Database className="w-5 h-5 text-primary" />
                      <h2 className="text-lg font-bold text-on-surface uppercase tracking-widest">Maidan Archives</h2>
                    </div>
                    <button 
                      onClick={() => setIsHistoryOpen(false)}
                      className="p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 rotate-270" />
                    </button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {archives.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-on-surface-variant">
                        <AlertCircle className="w-12 h-12 mb-4 opacity-20" />
                        <p className="text-sm font-bold uppercase tracking-widest opacity-40">No records found in archives</p>
                      </div>
                    ) : (
                      archives.map((archive) => (
                        <motion.div
                          key={archive.id}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => {
                            if (compareSessions.includes(archive.id)) {
                              setCompareSessions(prev => prev.filter(id => id !== archive.id));
                            } else if (compareSessions.length < 2) {
                              setCompareSessions(prev => [...prev, archive.id]);
                            } else {
                              loadArchive(archive);
                            }
                          }}
                          className={`p-4 border rounded-2xl cursor-pointer transition-all group ${
                            compareSessions.includes(archive.id)
                              ? 'bg-primary/20 border-primary shadow-[0_0_20px_rgba(242,202,80,0.1)]'
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3 h-3 text-primary" />
                              <span className="text-[10px] font-bold text-on-surface-variant uppercase">
                                {new Date(archive.timestamp).toLocaleString()}
                              </span>
                            </div>
                            <div className="flex gap-2">
                              {compareSessions.includes(archive.id) && (
                                <div className="bg-primary text-on-primary text-[8px] font-bold px-2 py-0.5 rounded uppercase">Selected</div>
                              )}
                              <button 
                                onClick={(e) => deleteArchive(archive.id, e)}
                                className="p-1.5 text-error/40 hover:text-error hover:bg-error/10 rounded-lg transition-all"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4">
                            <div>
                              <div className="text-[8px] text-primary/60 uppercase font-bold mb-1">Accuracy</div>
                              <div className="text-sm font-bold text-on-surface">{archive.avgAccuracy.toFixed(1)}%</div>
                            </div>
                            <div>
                              <div className="text-[8px] text-tertiary/60 uppercase font-bold mb-1">Shots</div>
                              <div className="text-sm font-bold text-on-surface">{archive.shots.length}</div>
                            </div>
                            <div>
                              <div className="text-[8px] text-primary-container/60 uppercase font-bold mb-1">Score</div>
                              <div className="text-sm font-bold text-tertiary">{archive.analysis.score}</div>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>

                  {compareSessions.length === 2 && (
                    <div className="p-4 border-t border-white/10 bg-primary/5">
                      <button 
                        onClick={() => setIsComparing(true)}
                        className="w-full py-3 bg-primary text-on-primary font-bold text-xs uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(242,202,80,0.3)] hover:scale-[1.02] transition-all"
                      >
                        Compare Selected Sessions
                      </button>
                    </div>
                  )}
                  
                  <div className="p-4 bg-black/40 border-t border-white/10">
                    <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-tighter text-center italic">
                      "Knowledge is the arrow that never misses its mark."
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Session Controls (Bottom Floating) */}
      <div className="absolute bottom-24 inset-x-0 z-20 flex justify-center px-6 pointer-events-none">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-neutral-950/90 backdrop-blur-2xl border border-primary/20 p-2 rounded-2xl flex items-center gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.8)] pointer-events-auto"
        >
          <button 
            onClick={clearHistory}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-all group"
            title="Reset Session"
          >
            <RotateCcw className="w-6 h-6 group-active:scale-90 duration-150" />
          </button>
          
          <div className="h-10 w-[1px] bg-primary/10"></div>
          
          <button 
            onClick={() => setIsActive(!isActive)}
            className={`${
              isActive ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-primary'
            } hover:brightness-110 font-headline font-bold px-8 py-3 rounded-xl flex items-center gap-3 transition-all active:scale-95 shadow-[0_0_20px_rgba(242,202,80,0.3)]`}
          >
            {isActive ? (
              <>
                <Pause className="w-5 h-5 fill-current" />
                <span className="uppercase tracking-widest text-sm">Pause Session</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span className="uppercase tracking-widest text-sm">Resume Session</span>
              </>
            )}
          </button>
          
          <div className="h-10 w-[1px] bg-primary/10"></div>
          
          <button 
            onClick={() => {
              setVoiceStatus("SNAPSHOT CAPTURED");
              setTimeout(() => setVoiceStatus(""), 2000);
            }}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-all group"
            title="Capture Frame"
          >
            <Camera className="w-6 h-6 group-active:scale-90 duration-150" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Control Bar - Desktop/Side Accents */}
      <footer className="fixed bottom-0 w-full z-30 px-6 py-8 flex justify-between items-end bg-gradient-to-t from-black/90 to-transparent pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <Link 
            to="/sakinah"
            className="p-4 bg-tertiary/10 backdrop-blur-xl rounded-xl border border-tertiary/30 hover:bg-tertiary/20 transition-colors flex items-center gap-3"
            title="Sakinah Mode"
          >
            <Heart className="w-6 h-6 text-tertiary" />
            <div className="flex flex-col">
              <span className="text-[8px] text-tertiary font-bold uppercase tracking-widest">Sakinah</span>
              <span className="text-[10px] text-on-surface font-bold uppercase tracking-tighter">Active</span>
            </div>
          </Link>
          <div className="flex flex-col">
            <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Current Rank</span>
            <span className="text-sm font-bold text-primary tracking-widest uppercase">Faris_Novice</span>
          </div>
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <button className="p-4 bg-surface-bright/20 backdrop-blur-xl rounded-xl border border-white/10 hover:bg-surface-bright/40 transition-colors">
            <Volume2 className="w-6 h-6 text-primary" />
          </button>
          <button className="p-4 bg-surface-bright/20 backdrop-blur-xl rounded-xl border border-white/10 hover:bg-surface-bright/40 transition-colors">
            <Maximize2 className="w-6 h-6 text-primary" />
          </button>
        </div>
      </footer>

      {/* Side HUD Accents */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-primary/20 rounded-r-full"></div>
      <div className="fixed right-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-primary/20 rounded-l-full"></div>
    </div>
  );
}
