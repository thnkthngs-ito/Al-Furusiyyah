import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Verified, 
  Lightbulb, 
  Brain, 
  Gauge, 
  Ruler, 
  Vibrate, 
  Timer, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Target,
  Award,
  BookOpen,
  Users,
  Menu,
  ChevronLeft,
  ChevronRight,
  History,
  Activity,
  Zap,
  Wind
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SessionArchive, ShotData, CONNECTIONS } from '../types';

export default function Analysis() {
  const [archives, setArchives] = useState<SessionArchive[]>(() => {
    const saved = localStorage.getItem('mamluk_training_archives');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedSessionIndex, setSelectedSessionIndex] = useState(0);
  const [selectedShotIndex, setSelectedShotIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);
  const [showLogs, setShowLogs] = useState(false);

  const session = archives[selectedSessionIndex];
  const shot = session?.shots[selectedShotIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && shot?.frames) {
      interval = setInterval(() => {
        setFrameIndex((prev) => (prev + 1) % shot.frames.length);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, shot]);

  const metrics = useMemo(() => {
    if (!session) return [
      { id: 'velocity', label: 'Release Velocity', value: '---', trend: 'No Data', icon: Gauge, color: 'text-tertiary', status: 'Inactive' },
      { id: 'draw', label: 'Draw Length', value: '---', trend: 'No Data', icon: Ruler, color: 'text-primary', status: 'Inactive' },
      { id: 'torque', label: 'Bow Hand Torque', value: '---', trend: 'No Data', icon: Vibrate, color: 'text-error', status: 'Inactive' },
      { id: 'expansion', label: 'Expansion Duration', value: '---', trend: 'No Data', icon: Timer, color: 'text-tertiary', status: 'Inactive' },
    ];

    const lastShot = session.shots[session.shots.length - 1];
    return [
      { 
        id: 'accuracy', 
        label: 'Avg Accuracy', 
        value: `${session.avgAccuracy.toFixed(1)}%`, 
        trend: session.avgAccuracy > 90 ? 'Optimal' : 'Needs Work', 
        icon: Target, 
        color: 'text-primary', 
        status: session.avgAccuracy > 90 ? 'Optimal' : 'Warning' 
      },
      { 
        id: 'force', 
        label: 'Avg Draw Force', 
        value: `${session.avgForce.toFixed(1)} lbs`, 
        trend: 'Stable', 
        icon: Ruler, 
        color: 'text-tertiary', 
        status: 'Stable' 
      },
      { 
        id: 'torque', 
        label: 'Avg Torque', 
        value: `${lastShot?.torque.toFixed(2) || '0.00'} Nm`, 
        trend: lastShot?.torque < 1.5 ? 'Optimal' : 'High', 
        icon: Vibrate, 
        color: lastShot?.torque < 1.5 ? 'text-tertiary' : 'text-error', 
        status: lastShot?.torque < 1.5 ? 'Optimal' : 'Warning' 
      },
      { 
        id: 'duration', 
        label: 'Session Time', 
        value: `${Math.floor(session.duration / 60)}m ${session.duration % 60}s`, 
        trend: 'Complete', 
        icon: Timer, 
        color: 'text-on-surface', 
        status: 'Complete' 
      },
    ];
  }, [session]);

  if (archives.length === 0) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 text-center">
        <History className="w-16 h-16 text-primary/20 mb-4" />
        <h2 className="text-2xl font-headline font-bold text-on-surface uppercase tracking-widest mb-2">No Archives Found</h2>
        <p className="text-on-surface-variant max-w-md mb-8">Complete a training session in the Maidan to generate tactical analysis data.</p>
        <Link to="/training" className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold uppercase tracking-widest shadow-lg hover:scale-105 transition-transform">
          Start Training
        </Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-surface text-on-surface font-body selection:bg-primary selection:text-on-primary min-h-screen"
    >
      <main className="pt-20 pb-24 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
        {/* Session Selector */}
        <section className="flex items-center justify-between bg-surface-container-low p-4 rounded-xl border border-primary/10">
          <div className="flex items-center gap-4">
            <div className="bg-primary/20 p-2 rounded-lg">
              <History className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Session Archive</h2>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase">{new Date(session.timestamp).toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setSelectedSessionIndex(prev => Math.max(0, prev - 1))}
              disabled={selectedSessionIndex === 0}
              className="p-2 hover:bg-white/5 rounded-lg disabled:opacity-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono font-bold">{selectedSessionIndex + 1} / {archives.length}</span>
            <button 
              onClick={() => setSelectedSessionIndex(prev => Math.min(archives.length - 1, prev + 1))}
              disabled={selectedSessionIndex === archives.length - 1}
              className="p-2 hover:bg-white/5 rounded-lg disabled:opacity-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* Diagnostic Hero: Video Replay */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 aspect-video w-full rounded-lg bg-black overflow-hidden border border-primary/20 relative">
            {/* Skeletal Visualization */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <rect width="100" height="100" fill="rgba(0,0,0,0.8)" />
                {/* Grid Lines */}
                <g stroke="rgba(242,202,80,0.05)" strokeWidth="0.1">
                  {Array.from({ length: 11 }).map((_, i) => (
                    <line key={`v-${i}`} x1={i * 10} y1="0" x2={i * 10} y2="100" />
                  ))}
                  {Array.from({ length: 11 }).map((_, i) => (
                    <line key={`h-${i}`} x1="0" y1={i * 10} x2="100" y2={i * 10} />
                  ))}
                </g>

                {shot && (
                  <g>
                    {/* Connections */}
                    {CONNECTIONS.map(([fromId, toId], i) => {
                      const joints = shot.frames ? shot.frames[frameIndex] : shot.joints;
                      const from = joints.find(j => j.id === fromId);
                      const to = joints.find(j => j.id === toId);
                      if (!from || !to) return null;
                      
                      const isHighlighted = session.analysis.highlightJoints.includes(fromId) && session.analysis.highlightJoints.includes(toId);

                      return (
                        <line 
                          key={`conn-${i}`}
                          x1={from.x} y1={from.y}
                          x2={to.x} y2={to.y}
                          stroke={isHighlighted ? "var(--color-primary)" : "rgba(88,231,170,0.4)"}
                          strokeWidth={isHighlighted ? 1.5 : 0.8}
                          className={isHighlighted ? "drop-shadow-[0_0_5px_#f2ca50]" : ""}
                        />
                      );
                    })}

                    {/* Joints */}
                    {(shot.frames ? shot.frames[frameIndex] : shot.joints).map((joint) => {
                      const isHighlighted = session.analysis.highlightJoints.includes(joint.id);
                      return (
                        <circle 
                          key={joint.id}
                          cx={joint.x} cy={joint.y}
                          r={isHighlighted ? 1.2 : 0.8}
                          fill={isHighlighted ? "var(--color-primary)" : "var(--color-tertiary)"}
                          className={isHighlighted ? "drop-shadow-[0_0_8px_#f2ca50]" : ""}
                        />
                      );
                    })}
                  </g>
                )}
              </svg>
            </div>

            {/* HUD Overlays */}
            <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="bg-surface/60 backdrop-blur-md p-3 rounded border border-tertiary/30">
                  <span className="text-[10px] uppercase tracking-widest text-tertiary block mb-1">Status: Analyzed</span>
                  <div className="text-xl font-bold font-headline text-on-surface uppercase tracking-tight">SHOT {selectedShotIndex + 1} REPLAY</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="bg-primary/10 backdrop-blur-md px-3 py-1 rounded border border-primary/20 text-primary text-[10px] font-bold tracking-tighter">VISION_AGENT_DATA</div>
                  <div className="text-4xl font-black font-headline text-primary drop-shadow-lg">{session.analysis.score}<span className="text-xl">%</span></div>
                  <div className="text-[10px] uppercase tracking-tighter text-on-surface-variant font-bold">Tactical Match</div>
                </div>
              </div>
              
              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-transform active:scale-95 shadow-[0_0_20px_rgba(242,202,80,0.3)] pointer-events-auto"
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                  {isPlaying ? 'Pause' : 'Review Loop'}
                </button>
                <button 
                  onClick={() => setShowLogs(!showLogs)}
                  className="bg-surface-container-high text-on-surface px-6 py-2 rounded-lg font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-transform active:scale-95 border border-white/10 pointer-events-auto"
                >
                  <Brain className="w-4 h-4" />
                  {showLogs ? 'Hide Logs' : 'Agent Logs'}
                </button>
              </div>
            </div>
            
            {/* Real-time Logs Overlay */}
            <AnimatePresence>
              {showLogs && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="absolute top-20 right-6 bottom-20 w-64 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 overflow-hidden flex flex-col pointer-events-auto"
                >
                  <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
                    <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-tertiary">Vision Agent Logs</span>
                  </div>
                  <div className="flex-grow overflow-y-auto space-y-3 no-scrollbar">
                    {session.feedbackHistory.map((log, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-[8px] text-primary font-bold uppercase">{log.tip}</span>
                          <span className="text-[8px] text-on-surface-variant font-mono">T+{i * 5}s</span>
                        </div>
                        <p className="text-[10px] text-on-surface-variant leading-tight font-mono">{log.feedback}</p>
                      </div>
                    ))}
                    {session.feedbackHistory.length === 0 && (
                      <p className="text-[10px] text-on-surface-variant italic">No logs recorded for this session.</p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Shot Selector & Quick Stats */}
          <div className="space-y-4">
            <div className="bg-surface-container-low p-4 rounded-xl border border-white/5">
              <h3 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4">Shot Selection</h3>
              <div className="grid grid-cols-5 gap-2">
                {session.shots.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSelectedShotIndex(i);
                      setFrameIndex(0);
                    }}
                    className={`aspect-square rounded-lg border flex items-center justify-center text-xs font-mono transition-all ${
                      selectedShotIndex === i 
                        ? 'bg-primary border-primary text-on-primary shadow-[0_0_10px_rgba(242,202,80,0.3)]' 
                        : 'bg-white/5 border-white/10 text-on-surface-variant hover:bg-white/10'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>

            {shot && (
              <div className="bg-surface-container-low p-4 rounded-xl border border-white/5 space-y-4">
                <h3 className="text-[10px] font-bold text-tertiary uppercase tracking-[0.2em]">Shot Metrics</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-black/40 rounded-lg border border-white/5">
                    <span className="text-[8px] text-on-surface-variant uppercase block mb-1">Accuracy</span>
                    <span className="text-lg font-bold text-primary">{shot.accuracy.toFixed(1)}%</span>
                  </div>
                  <div className="p-3 bg-black/40 rounded-lg border border-white/5">
                    <span className="text-[8px] text-on-surface-variant uppercase block mb-1">Release</span>
                    <span className="text-lg font-bold text-tertiary">{shot.releaseTime.toFixed(0)}ms</span>
                  </div>
                  <div className="p-3 bg-black/40 rounded-lg border border-white/5">
                    <span className="text-[8px] text-on-surface-variant uppercase block mb-1">Force</span>
                    <span className="text-lg font-bold text-on-surface">{shot.drawForce.toFixed(1)}</span>
                  </div>
                  <div className="p-3 bg-black/40 rounded-lg border border-white/5">
                    <span className="text-[8px] text-on-surface-variant uppercase block mb-1">Torque</span>
                    <span className="text-lg font-bold text-primary-container">{shot.torque.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Bento Metrics Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Core Metric: Release */}
          <div className="md:col-span-1 bg-surface-container-low p-6 rounded-lg border border-primary/10 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Zap className="w-24 h-24" />
            </div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-headline text-primary text-sm uppercase tracking-widest">Release Technique</h3>
                <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-tighter">VISION ANALYSIS</p>
              </div>
              <Verified className="w-5 h-5 text-tertiary" />
            </div>
            <p className="text-xs text-on-surface leading-relaxed mb-4">"{session.analysis.release}"</p>
            <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-tertiary" style={{ width: `${session.analysis.score}%` }}></div>
            </div>
          </div>

          {/* Core Metric: Follow-Through */}
          <div className="md:col-span-1 bg-surface-container-low p-6 rounded-lg border border-primary/10 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Activity className="w-24 h-24" />
            </div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-headline text-primary text-sm uppercase tracking-widest">Follow-Through</h3>
                <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-tighter">SKELETAL STABILITY</p>
              </div>
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <p className="text-xs text-on-surface leading-relaxed mb-4">"{session.analysis.followThrough}"</p>
            <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: '85%' }}></div>
            </div>
          </div>

          {/* Insight Card: Master Suggestion */}
          <div className="md:col-span-1 bg-primary text-on-primary p-6 rounded-lg relative overflow-hidden flex flex-col justify-between">
            <div className="z-10">
              <h3 className="font-headline text-on-primary-container text-xs uppercase tracking-[0.2em] mb-2 font-bold">Master's Summary</h3>
              <p className="text-sm font-bold leading-tight italic">"{session.analysis.summary}"</p>
            </div>
            <div className="z-10 mt-4 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-tighter opacity-70">Source: AI al-Ramī</span>
              <Link to="/training" className="bg-on-primary text-primary px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-on-primary/80 transition-colors">Return to Maidan</Link>
            </div>
            <div className="absolute top-0 right-0 p-2 opacity-20">
              <Brain className="w-16 h-16" />
            </div>
          </div>
        </section>

        {/* Technical Scrollable Metrics */}
        <section className="space-y-4">
          <h2 className="font-headline text-xs text-on-surface-variant uppercase tracking-[0.3em] pl-2 border-l-2 border-primary/40">Session Micro-Metrics</h2>
          <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar -mx-4 px-4 scroll-smooth">
            {metrics.map((metric) => (
              <div key={metric.id} className="flex-none w-64 bg-surface-container-low p-4 rounded-lg border border-primary/10 hover:bg-surface-container-high transition-colors cursor-pointer">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-8 h-8 rounded ${metric.color}/10 flex items-center justify-center`}>
                    <metric.icon className={`w-4 h-4 ${metric.color}`} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{metric.label}</span>
                </div>
                <div className="text-xl font-headline font-bold text-on-surface">{metric.value}</div>
                <div className={`mt-2 text-[10px] flex items-center gap-1 ${metric.status === 'Warning' ? 'text-error' : 'text-tertiary'}`}>
                  {metric.status === 'Warning' ? <AlertTriangle className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                  {metric.trend}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Final Summary Asymmetry Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-8">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold leading-tight uppercase tracking-tight">REFINED <br/><span className="text-primary italic">Sakinah</span> State</h2>
            <p className="text-on-surface-variant leading-relaxed font-body text-sm">
              The biometric data confirms a state of {session.avgHeartRate < 80 ? 'deep focus' : 'active engagement'} during this session. Your heart rate averaged {session.avgHeartRate} BPM, indicating {session.avgHeartRate < 80 ? 'mastery over breath' : 'high intensity training'}.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="flex-1 bg-surface-container-high text-on-surface px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest border border-primary/10 hover:bg-surface-bright transition-all">Export Data</button>
              <Link to="/caravan/tribute" className="flex-1 bg-primary text-on-primary px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest shadow-lg active:scale-95 transition-transform text-center">Share Session</Link>
            </div>
          </div>
          <div className="bg-surface-container-low p-2 rounded-xl border border-primary/10">
            <div className="h-48 rounded-lg bg-surface relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-10">
                <img 
                  src="https://picsum.photos/seed/archery/800/400" 
                  alt="Background Texture" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-center z-10">
                <div className="text-6xl font-headline font-black text-primary/20 tracking-tighter uppercase">Maidan</div>
                <div className="text-sm font-headline text-primary tracking-[0.4em] -mt-6 font-bold uppercase">Tactical</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </motion.div>
  );
}
