import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Medal, 
  Sparkles, 
  LineChart, 
  Landmark, 
  Unlock, 
  BookOpen,
  ChevronLeft,
  Search,
  Loader2,
  Cpu
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getHeritageInsight } from '../services/heritageService';

export default function Investigation() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{insight: string, quote: string, source: string} | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const result = await getHeritageInsight("Biomechanical Nexus: Elbow Alignment", "The archer is investigating Folio 42r of Kitab al-Furusiyya, focusing on the elbow alignment diagrams.");
      setAnalysisResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 px-4 md:px-8 max-w-7xl mx-auto space-y-8 pb-32"
    >
      <div className="flex items-center gap-4 mb-4">
        <Link to="/caravan/map" className="p-2 bg-surface-container-high border border-primary/20 text-primary rounded-full hover:bg-surface-container-highest transition-all">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div>
          <p className="text-primary font-tactical text-[10px] uppercase tracking-[0.2em]">Back to Quest Map</p>
          <h2 className="text-on-surface font-headline text-lg uppercase">Manuscript Investigation</h2>
        </div>
      </div>

      {/* Top Section: High-Resolution Scan */}
      <section className="relative mt-4 mb-8">
        <div className="relative w-full aspect-[16/10] md:aspect-[21/9] rounded-lg overflow-hidden border border-outline-variant/20 bg-surface-container-lowest">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD65mithlrcetcyL-hL6iR5L28HFj6YoTO4w91WrDEwhwubs1YHUfHJnch747VNKQU_04zYVy7QrNB4ZsLWb6yug89Rcb3L--Wmkmo0JBk2Sz6sexmiHLNILwOpyJ9R89T4CUULgUoXPtpmfUGTbiNb-1_ZtSXC8-ir49h03xZUsn3WkKg1cghQ_h-tycD96-IuHDg3Dr1O_rzJoh-6G2OhFvVrSFrf3NnFy1M3RJ3iGKsNbILYsTwdvcMpMLgVBo8rb0JVpnrL9g0"
            alt="Kitab al-Furusiyya Scan" 
            className="w-full h-full object-cover opacity-60 manuscript-scan"
            referrerPolicy="no-referrer"
          />
          {/* AR Annotations Overlay */}
          <div className="absolute inset-0 pointer-events-none p-6">
            <div className="absolute top-1/4 left-1/3 border-l-2 border-tertiary h-16 pl-4">
              <div className="bg-tertiary/10 backdrop-blur-md px-3 py-1 text-tertiary text-[10px] font-tactical uppercase tracking-widest border border-tertiary/20">
                Biomechanical Nexus: Elbow Alignment
              </div>
              <div className="tactical-line h-px w-32 mt-2 opacity-50" />
            </div>
            <div className="absolute bottom-1/4 right-1/4 border-r-2 border-tertiary h-12 pr-4 flex flex-col items-end">
              <div className="bg-tertiary/10 backdrop-blur-md px-3 py-1 text-tertiary text-[10px] font-tactical uppercase tracking-widest border border-tertiary/20">
                Sunnah Stance Frequency Detected
              </div>
              <div className="tactical-line h-px w-24 mt-2 opacity-50" />
            </div>
            {/* HUD Scanner Effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-tertiary/5 to-transparent h-20 w-full animate-scan opacity-20 top-1/2" />
          </div>
          
          <div className="absolute top-4 right-4 flex gap-2 pointer-events-auto">
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="bg-primary/20 backdrop-blur-md border border-primary/40 text-primary px-4 py-2 rounded-lg font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-primary/30 transition-all"
            >
              {isAnalyzing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Cpu className="w-3 h-3" />}
              {isAnalyzing ? 'Analyzing...' : 'Deploy Tactical Analyzer'}
            </button>
          </div>

          <div className="absolute bottom-4 left-4 flex flex-col gap-1">
            <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase">Document Identifier</span>
            <span className="text-on-surface font-headline text-lg uppercase">KITAB AL-FURUSIYYA // VOL. IV</span>
          </div>
        </div>

        <AnimatePresence>
          {analysisResult && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-4"
            >
              <div className="bg-surface-container-high border border-primary/30 p-6 rounded-xl relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Search className="w-16 h-16 text-primary" />
                </div>
                <h4 className="text-sm font-bold text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  AI Tactical Extraction Complete
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <p className="text-xs text-on-surface/90 leading-relaxed">{analysisResult.insight}</p>
                    <div className="p-3 bg-black/20 rounded border-l-2 border-primary italic text-[10px] text-on-surface-variant">
                      "{analysisResult.quote}" — {analysisResult.source}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-on-surface-variant">
                      <span>Historical Fidelity</span>
                      <span>98%</span>
                    </div>
                    <div className="w-full h-1 bg-surface-container-lowest rounded-full overflow-hidden">
                      <div className="w-[98%] h-full bg-primary" />
                    </div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-on-surface-variant">
                      <span>Tactical Relevance</span>
                      <span>High</span>
                    </div>
                    <button 
                      onClick={() => setAnalysisResult(null)}
                      className="text-[10px] font-bold uppercase text-primary hover:underline"
                    >
                      Close Analysis
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Mid Section: Status Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="col-span-2 bg-surface-container-low p-6 rounded-lg border border-primary/10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h2 className="text-primary text-[10px] font-bold tracking-widest uppercase mb-1">Investigation Progress</h2>
              <p className="font-headline text-xl uppercase tracking-tighter">Manuscript Integrity</p>
            </div>
            <span className="text-tertiary font-headline text-2xl">74%</span>
          </div>
          <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '74%' }}
              className="h-full bg-gradient-to-r from-primary to-tertiary" 
            />
          </div>
        </div>
        <button className="flex items-center justify-center gap-4 bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold uppercase tracking-widest py-6 px-8 rounded-lg shadow-[0_0_20px_rgba(242,202,80,0.2)] active:scale-95 transition-transform group">
          <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          STAR WISDOM
        </button>
      </div>

      {/* Bottom Section: Deciphering Console (Bento Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-12">
        {/* Task 1: Analyze Biomechanics */}
        <div className="md:col-span-2 bg-surface-container-high/40 backdrop-blur-md p-6 rounded-lg border border-outline-variant/10 hover:border-primary/30 transition-all group cursor-pointer">
          <div className="flex justify-between items-start mb-12">
            <LineChart className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-bold text-outline uppercase tracking-widest">Active Task</span>
          </div>
          <h3 className="font-headline text-lg uppercase mb-2">Analyze Biomechanics</h3>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Cross-referencing the drawing technique with AI postural models to optimize tension distribution.</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
            <span className="text-tertiary text-[10px] font-bold tracking-widest uppercase">Processing Neural Links...</span>
          </div>
        </div>

        {/* Task 2: Compare to Sunnah Stance */}
        <Link to="/library/comparison" className="bg-surface-container-high/40 backdrop-blur-md p-6 rounded-lg border border-outline-variant/10 hover:border-primary/30 transition-all group cursor-pointer">
          <div className="flex justify-between items-start mb-12">
            <Landmark className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
          </div>
          <h3 className="font-headline text-lg uppercase mb-2">Sunnah Stance</h3>
          <p className="text-on-surface-variant text-xs leading-relaxed">Historical alignment verification with authentic Prophetic traditions.</p>
          <div className="mt-8 pt-4 border-t border-outline-variant/10">
            <span className="text-primary text-[10px] font-bold tracking-widest uppercase">Launch Comparison</span>
          </div>
        </Link>

        {/* Task 3: Unlock Ustadh Commentary */}
        <div className="bg-surface-container-high/40 backdrop-blur-md p-6 rounded-lg border border-outline-variant/10 hover:border-primary/30 transition-all group cursor-pointer">
          <div className="flex justify-between items-start mb-12">
            <Unlock className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
          </div>
          <h3 className="font-headline text-lg uppercase mb-2">Ustadh Notes</h3>
          <p className="text-on-surface-variant text-xs leading-relaxed">Requires Level 5 Mastery to unlock the Grandmaster's tactical commentary.</p>
          <div className="mt-8 pt-4 border-t border-outline-variant/10">
            <span className="text-outline text-[10px] font-bold tracking-widest uppercase">Locked</span>
          </div>
        </div>

        {/* Secondary Row Bento */}
        <div className="md:col-span-1 bg-surface-container-lowest p-6 rounded-lg border border-outline-variant/10">
          <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest mb-4">Archived Metadata</h4>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-[10px] text-outline uppercase">Era</span>
              <span className="text-[10px] text-on-surface">14th Century</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[10px] text-outline uppercase">Region</span>
              <span className="text-[10px] text-on-surface">Cairo, Mamluk Sultanate</span>
            </div>
          </div>
        </div>
        <div className="md:col-span-3 bg-surface-container-low p-6 rounded-lg border border-outline-variant/10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="p-3 bg-primary/10 rounded-full">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-xs text-on-surface-variant font-medium">The findings are being compiled into your personal collection.</p>
              <Link to="/library" className="text-primary text-[10px] font-bold uppercase tracking-widest mt-1 hover:underline">View my collection</Link>
            </div>
          </div>
          <div className="hidden md:flex -space-x-2">
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center text-[10px] font-bold">JD</div>
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center text-[10px] font-bold">MK</div>
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-primary text-on-primary flex items-center justify-center text-[10px] font-bold">+12</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
