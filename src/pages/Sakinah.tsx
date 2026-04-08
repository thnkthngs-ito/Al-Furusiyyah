import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Target, 
  Brain, 
  Wind, 
  Heart,
  Menu,
  Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { visionAgentService, VisionData } from '../services/visionAgentService';

export default function Sakinah() {
  const [visionData, setVisionData] = useState<VisionData | null>(null);

  useEffect(() => {
    visionAgentService.connect();
    const unsubscribe = visionAgentService.onData((data) => {
      setVisionData(data);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  const bio = visionData?.bioFeedback || {
    bpm: 65,
    sakinahLevel: 78,
    mentalState: "FOCUSED"
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-surface text-on-surface font-body selection:bg-primary/30 min-h-screen flex flex-col overflow-x-hidden"
    >
      <main className="flex-1 mt-16 mb-20 px-6 py-8 relative">
        {/* Calligraphic Background Watermark */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03] flex items-center justify-center select-none">
          <span className="text-[40rem] font-headline text-on-surface leading-none rotate-12">فراسة</span>
        </div>

        {/* HUD Bio-Feedback Layer */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[618px]">
          {/* Real-time BPM Indicator */}
          <div className="absolute top-0 right-0 flex flex-col items-end gap-1">
            <span className="font-headline text-primary/60 text-xs tracking-[0.2em] uppercase font-bold">Tactical Vitals</span>
            <div className="flex items-baseline gap-2">
              <motion.span 
                key={bio.bpm}
                initial={{ scale: 1.2, color: 'var(--color-tertiary)' }}
                animate={{ scale: 1, color: 'var(--color-on-surface)' }}
                className="font-headline text-5xl font-bold text-on-surface"
              >
                {bio.bpm}
              </motion.span>
              <span className="font-headline text-sm text-tertiary font-bold tracking-widest uppercase">BPM</span>
            </div>
            <div className="w-32 h-1 bg-surface-container-highest rounded-full overflow-hidden mt-2">
              <motion.div 
                animate={{ width: `${(bio.bpm / 120) * 100}%` }}
                className="h-full bg-tertiary shadow-[0_0_10px_#58e7aa]"
              />
            </div>
          </div>

          {/* The Sakinah Ring (Central Interaction) */}
          <div className="relative flex items-center justify-center w-80 h-80">
            {/* Outer Pulse Rings */}
            <motion.div 
              animate={{ 
                scale: [1, 1.1 + (bio.bpm / 100), 1], 
                opacity: [0.3, 0.1, 0.3] 
              }}
              transition={{ 
                duration: 60 / bio.bpm, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute inset-0 rounded-full border-[0.5px] border-tertiary/20"
            />
            <div className="absolute inset-4 rounded-full border-[0.5px] border-tertiary/40"></div>
            
            {/* Main Breathing Ring */}
            <div className="w-64 h-64 rounded-full border-2 border-tertiary shadow-[0_0_60px_rgba(88,231,170,0.15)] flex flex-col items-center justify-center relative bg-surface-container-lowest/40 backdrop-blur-md">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Target className="text-tertiary w-16 h-16 fill-tertiary/20" />
              </motion.div>
              <div className="mt-4 flex flex-col items-center">
                <span className="font-headline text-2xl font-bold tracking-widest text-on-surface uppercase">
                  {bio.sakinahLevel > 90 ? 'Release' : 'Focus'}
                </span>
                <div className="flex items-center gap-1 mt-1">
                  <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                  <span className="font-headline text-[10px] text-tertiary/80 uppercase tracking-tighter font-bold">
                    {bio.sakinahLevel > 90 ? 'Breath Held' : 'Calibrating...'}
                  </span>
                </div>
              </div>
              
              {/* Emerald Wave Visualizations */}
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
                <motion.circle 
                  cx="50" cy="50" r="48" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeDasharray="301.59"
                  animate={{ strokeDashoffset: 301.59 * (1 - bio.sakinahLevel / 100) }}
                  className="text-tertiary" 
                />
                <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 4" className="text-tertiary/20" />
              </svg>
            </div>

            {/* Secondary Accents */}
            <div className="absolute -top-4 -left-4 font-headline text-[10px] text-primary/40 uppercase tracking-widest border-l border-t border-primary/20 pt-2 pl-2 font-bold">
              System: {visionAgentService.isConnected() ? 'Active' : 'Standby'}
            </div>
            <div className="absolute -bottom-4 -right-4 font-headline text-[10px] text-primary/40 uppercase tracking-widest border-r border-b border-primary/20 pb-2 pr-2 text-right font-bold">
              Calibration: {bio.sakinahLevel.toFixed(1)}%
            </div>
          </div>

          {/* Achievement Message */}
          <div className="mt-12 text-center">
            <h2 className="font-headline text-3xl font-bold text-tertiary tracking-tight drop-shadow-sm uppercase">
              {bio.sakinahLevel > 90 ? 'Sakinah Achieved' : 'Seeking Stillness'}
            </h2>
            <p className="font-headline text-sm text-on-surface-variant tracking-[0.15em] uppercase mt-1 font-bold">
              {bio.sakinahLevel > 90 ? 'Perfect Release Window' : 'Align Heart & Breath'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-16 flex gap-6 w-full max-w-sm">
            <button 
              disabled={bio.sakinahLevel < 90}
              className="flex-1 bg-primary text-on-primary py-4 rounded font-headline font-bold uppercase tracking-widest transition-all hover:brightness-110 active:scale-95 shadow-[0_0_20px_rgba(242,202,80,0.3)] disabled:opacity-30 disabled:grayscale"
            >
              Execute Shot
            </button>
          </div>
        </div>

        {/* Data Grid (Bento Style) */}
        <div className="grid grid-cols-2 gap-4 mt-12 mb-8">
          <div className="bg-surface-container-low p-5 rounded-lg border border-primary/20 flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <Brain className="text-primary w-6 h-6" />
              <span className="font-headline text-[10px] text-primary/60 uppercase font-bold">Mental State</span>
            </div>
            <div>
              <motion.div 
                key={bio.mentalState}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xl font-headline font-bold text-on-surface uppercase"
              >
                {bio.mentalState}
              </motion.div>
              <div className="text-[10px] text-tertiary uppercase tracking-wider font-bold">Synchronized</div>
            </div>
          </div>
          <div className="bg-surface-container-low p-5 rounded-lg border border-primary/5 flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <Activity className="text-secondary w-6 h-6" />
              <span className="font-headline text-[10px] text-on-surface-variant uppercase font-bold">Stability Index</span>
            </div>
            <div>
              <div className="text-xl font-headline font-bold text-on-surface uppercase">
                {(bio.sakinahLevel * 0.98).toFixed(1)}%
              </div>
              <div className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">Tactical Hold</div>
            </div>
          </div>
          <div className="col-span-2 bg-surface-container-high p-6 rounded-lg relative overflow-hidden h-40 border border-primary/5">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="font-headline text-xs text-tertiary uppercase tracking-[0.3em] mb-1 font-bold">Mamluk Insight</div>
                <h3 className="font-headline text-xl font-bold leading-tight max-w-[60%] text-on-surface uppercase tracking-tight">"Stillness of the heart is the foundation of the arrow."</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 h-[1px] bg-primary/40"></span>
                <span className="font-headline text-[10px] text-primary uppercase tracking-widest italic font-bold">Kitab al-Furusiyya</span>
              </div>
            </div>
            <div className="absolute top-0 right-0 h-full w-1/3 opacity-20">
              <img 
                src="https://picsum.photos/seed/mamluk-scroll/400/400" 
                alt="Ancient Scroll Background" 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </main>
    </motion.div>
  );
}
