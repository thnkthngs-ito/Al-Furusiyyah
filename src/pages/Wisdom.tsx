import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Pause, 
  Play,
  BookOpen, 
  Stars, 
  Users, 
  Target, 
  Award,
  Menu,
  RefreshCw,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getHeritageInsight } from '../services/heritageService';

export default function Wisdom() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [wisdom, setWisdom] = useState({
    insight: "The bow is the root of the tree of the mujahid; the arrow is its fruit. He who waters the root with patience shall taste the sweetness of the fruit in the hour of trial.",
    quote: "Patience is the first arrow in the quiver.",
    source: "Makhzūn al-Ramī, Vol II"
  });

  const generateNewWisdom = async () => {
    setIsGenerating(true);
    try {
      const result = await getHeritageInsight("Daily Archery Wisdom", "Provide a profound teaching for an archer starting their day.");
      setWisdom(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-surface text-on-surface font-body selection:bg-primary selection:text-on-primary min-h-screen flex flex-col"
    >
      <main className="flex-1 pt-24 pb-32 px-6 max-w-4xl mx-auto w-full relative">
        {/* Calligraphic Watermark Background */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-[0.03]">
          <span className="font-headline text-[40rem] rotate-12 select-none">رماية</span>
        </div>

        {/* AI Status HUD */}
        <div className="mb-12 flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-primary text-[10px] tracking-[0.2em] font-bold uppercase">System State</p>
            <div className="flex items-center space-x-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
              </span>
              <h2 className="text-sm font-headline font-medium tracking-tight text-on-surface uppercase">AI al-Ramī is Resonating</h2>
            </div>
          </div>
          <div className="text-right">
            <p className="text-on-surface-variant text-[10px] tracking-widest uppercase font-bold">Cycle Duration</p>
            <p className="text-lg font-body font-light tabular-nums">04:12</p>
          </div>
        </div>

        {/* Holographic Waveform Container */}
        <section className="relative h-64 md:h-80 w-full flex items-center justify-center mb-12 bg-gradient-to-b from-primary/5 to-transparent rounded-3xl">
          <div className="flex items-end justify-center space-x-1.5 md:space-x-2 h-full w-full p-8">
            {/* Randomized height bars for waveform effect */}
            {[12, 20, 32, 48, 64, 56, 40, 52, 36, 24, 16].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 1, delay: i * 0.05, repeat: Infinity, repeatType: 'reverse' }}
                className="w-1.5 md:w-2 bg-gradient-to-t from-primary-container to-primary rounded-full shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                style={{ opacity: (i + 1) / 11 }}
              />
            ))}
          </div>
          
          {/* Central Audio Action */}
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 m-auto w-20 h-20 bg-primary/10 backdrop-blur-md rounded-full border border-primary/20 flex items-center justify-center group hover:bg-primary/20 transition-all duration-300"
          >
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(242,202,80,0.5)] group-active:scale-90 transition-transform">
              {isPlaying ? <Pause className="w-8 h-8 text-on-primary fill-current" /> : <Play className="w-8 h-8 text-on-primary fill-current ml-1" />}
            </div>
          </button>
        </section>

        {/* The Wisdom Card: Manuscript Leaf */}
        <article className="bg-surface-container-low p-8 border border-primary/10 relative overflow-hidden rounded-lg min-h-[300px] flex flex-col">
          {/* Decorative Gold Edge */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-primary/40 to-transparent"></div>
          
          <header className="flex justify-between items-start mb-8">
            <div>
              <span className="text-primary text-[10px] tracking-[0.3em] font-bold uppercase block mb-2">Hadith of the Bow</span>
              <h3 className="text-2xl font-headline text-on-surface uppercase tracking-tight">The Root of Victory</h3>
            </div>
            <button 
              onClick={generateNewWisdom}
              disabled={isGenerating}
              className="p-2 hover:bg-white/5 rounded-full text-primary transition-colors disabled:opacity-30"
            >
              {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
            </button>
          </header>

          <AnimatePresence mode="wait">
            <motion.div 
              key={wisdom.quote}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 flex-grow"
            >
              <p className="text-xl md:text-2xl font-light italic text-on-surface leading-relaxed font-body">
                "{wisdom.insight}"
              </p>
              <div className="flex items-center space-x-4 pt-4">
                <div className="h-[1px] flex-1 bg-outline-variant/30"></div>
                <span className="text-[10px] font-body text-outline tracking-widest uppercase font-bold">{wisdom.source}</span>
                <div className="h-[1px] flex-1 bg-outline-variant/30"></div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Action Cluster */}
          <footer className="mt-10 flex flex-wrap gap-4">
            <button className="flex-1 bg-primary text-on-primary py-4 px-6 flex items-center justify-center space-x-2 font-bold text-xs tracking-widest uppercase hover:opacity-90 transition-opacity rounded">
              <Stars className="w-4 h-4" />
              <span>Star Wisdom</span>
            </button>
            <button className="flex-1 bg-surface-container-highest text-on-surface border border-outline-variant/50 py-4 px-6 flex items-center justify-center space-x-2 font-bold text-xs tracking-widest uppercase hover:bg-surface-bright transition-colors rounded">
              <Users className="w-4 h-4" />
              <span>Share to Caravan</span>
            </button>
          </footer>
        </article>
      </main>
    </motion.div>
  );
}
