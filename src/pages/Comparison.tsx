import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  LineChart, 
  History, 
  ArrowLeftRight, 
  ArrowRight, 
  Cpu, 
  BookOpen,
  ChevronLeft,
  Sparkles,
  Loader2
} from 'lucide-react';
import { getHeritageInsight } from '../services/heritageService';

export default function Comparison() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<{insight: string, quote: string, source: string} | null>(null);

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const result = await getHeritageInsight("Posture Comparison: Modern vs Mamluk", "Comparing a modern archer's skeletal tracking (72.4° shoulder pivot) to the Mamluk ideal (68.0° anchor).");
      setAnalysis(result);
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
      className="pt-24 pb-32 px-6 max-w-[1600px] mx-auto space-y-12"
    >
      <div className="flex items-center gap-4 mb-4">
        <Link to="/library/investigation" className="p-2 bg-surface-container-high border border-primary/20 text-primary rounded-full hover:bg-surface-container-highest transition-all">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div>
          <p className="text-primary font-tactical text-[10px] uppercase tracking-[0.2em]">Back to Investigation</p>
          <h2 className="text-on-surface font-headline text-lg uppercase">Posture Comparison</h2>
        </div>
      </div>

      {/* Tool Header */}
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <LineChart className="w-4 h-4" />
            <span className="text-[10px] font-body uppercase tracking-[0.3em]">Module // Tactical Analytics</span>
          </div>
          <h2 className="text-4xl font-headline font-bold text-on-surface uppercase">Posture Comparison</h2>
          <p className="text-on-surface-variant max-w-xl font-light leading-relaxed">
            Analyzing biomechanical alignment from 14th-century <span className="text-primary italic">Nihayat al-Su'l</span> manuscripts against modern high-fidelity skeletal tracking data.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-6 py-2 bg-surface-container-low gold-leaf-border text-primary text-[10px] font-bold uppercase tracking-widest hover:bg-surface-container-high transition-all">
            Export Data
          </button>
          <button 
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
            className="px-6 py-2 bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-2"
          >
            {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {isAnalyzing ? 'Analyzing...' : 'Run Comparative Analysis'}
          </button>
        </div>
      </header>

      {/* Main Comparative Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Analysis Engine (Visuals) */}
        <div className="lg:col-span-8 space-y-8">
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/20 rounded-xl overflow-hidden border border-outline-variant/30">
            {/* Modern Telemetry */}
            <div className="bg-surface-container-low p-6 relative group overflow-hidden">
              <div className="absolute top-4 left-4 z-10">
                <span className="px-2 py-1 bg-tertiary/10 text-tertiary text-[9px] font-bold tracking-tighter uppercase rounded border border-tertiary/20">Live Feed // Emerald-Stream</span>
              </div>
              <div className="aspect-[3/4] bg-surface-container-lowest rounded-lg border border-outline-variant/20 relative flex items-center justify-center overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8v2P9jTNgcX1ilUn8qi_fibWuLBztwPFmXTXC-i82Yr6lPu0SXA81SUYQwgHYcBsL3GSXGq2eK4KokwRcNH-4V1DwlQbn752kllsN1F-NWRGIMAozh3HvXNF_sHI-ic768dsB01gZiLCWLnFGR28HLRNT8KsCCeIqsveEXxG3Vt3sPqJJiKX71hxEikkVI3CYfxlkxC_Azd8IbylkXdq8wTlFsQNC0j9phf4jFqrT1t82SDDzIti4kCopWueMrNTlC5CSvQpks9o"
                  alt="Skeletal tracking"
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
                  <div className="flex justify-end">
                    <div className="text-right">
                      <div className="text-tertiary text-2xl font-tactical font-bold tracking-tighter">72.4°</div>
                      <div className="text-[9px] text-tertiary/60 uppercase">Shoulder Pivot</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-1 bg-tertiary/20 rounded-full relative overflow-hidden">
                      <div className="absolute inset-0 bg-tertiary w-3/4" />
                    </div>
                    <div className="h-1 bg-error/20 rounded-full relative overflow-hidden">
                      <div className="absolute inset-0 bg-error w-1/4" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center text-[10px] font-body uppercase text-on-surface-variant tracking-wider">
                <span>Biometric Calibration</span>
                <span className="text-tertiary">Active</span>
              </div>
            </div>

            {/* Historical Manual */}
            <div className="bg-surface-container-low p-6 relative group overflow-hidden">
              <div className="absolute top-4 left-4 z-10">
                <span className="px-2 py-1 bg-primary/10 text-primary text-[9px] font-bold tracking-tighter uppercase rounded border border-primary/20">Codex Ms. Or. 3631 // Mamluk Gold</span>
              </div>
              <div className="aspect-[3/4] bg-[#1c1b1d] rounded-lg border border-primary/10 relative flex items-center justify-center overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_StH1SdFAqslEpbavaGlNv8MDpK_Ev15qD6yayHZjNMhE3w2EE3IZ7Sec4itRqRnxKjDrCTjkt2UBNSXUf7BREbUcNYd_g6GLlT6wipdB9XcxLDB1GYrLj4wG3jaAcYUlWAdnXi2Sp7cxpLkEInLLX4dtglLqA36-PToi1k3lgDRq7oDi8xPhetYeESDNlemsNJOZU_JGn-DRMpRG8WQQA_6ypJCARMWW0uOxXrMoIq3iIbos6vZIQL5wKFAaGQ8BtwwIIIX7nbY"
                  alt="Historical manual"
                  className="w-full h-full object-cover opacity-70 sepia-[0.3]"
                  referrerPolicy="no-referrer"
                />
                <svg className="absolute inset-0 w-full h-full text-primary/40 stroke-current fill-none" viewBox="0 0 100 100">
                  <circle cx="50" cy="30" fill="currentColor" r="2" />
                  <line strokeDasharray="2" strokeWidth="0.5" x1="50" x2="50" y1="30" y2="60" />
                  <path d="M40 45 L50 30 L60 45" strokeWidth="1" />
                </svg>
                <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
                  <div className="flex justify-end">
                    <div className="text-right">
                      <div className="text-primary text-2xl font-tactical font-bold tracking-tighter">68.0°</div>
                      <div className="text-[9px] text-primary/60 uppercase">Ideal Anchor</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center text-[10px] font-body uppercase text-on-surface-variant tracking-wider">
                <span>Historical Reference</span>
                <span className="text-primary">Authenticated</span>
              </div>
            </div>

            {/* Center HUD Divider */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-surface-container-highest rounded-full border border-primary/30 flex items-center justify-center z-20 backdrop-blur-md">
              <ArrowLeftRight className="w-6 h-6 text-primary" />
            </div>
          </div>

          {/* Ustadh's Commentary */}
          <section className="bg-surface-container-low border-l-2 border-primary p-8 rounded-r-xl holographic-glow relative overflow-hidden">
            <AnimatePresence mode="wait">
              {analysis ? (
                <motion.div 
                  key="ai-analysis"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex items-start gap-6"
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded border border-primary/30 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-primary" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-headline text-xl text-primary tracking-tight uppercase">AI Master's Verdict // Comparative Log</h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm italic">
                      "{analysis.insight}"
                    </p>
                    <div className="p-3 bg-black/20 rounded border-l-2 border-primary italic text-[10px] text-on-surface-variant">
                      "{analysis.quote}" — {analysis.source}
                    </div>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setAnalysis(null)}
                        className="text-[9px] font-body font-bold uppercase tracking-widest text-primary hover:underline"
                      >
                        Reset to Historical Commentary
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="static-commentary"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex items-start gap-6"
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-surface-container-highest rounded border border-outline-variant/30 flex items-center justify-center">
                    <History className="w-8 h-8 text-primary" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-headline text-xl text-primary tracking-tight uppercase">Ustadh's Commentary // Deviation Log</h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm italic">
                      "The modern practitioner shows a significant variance in the scapular retraction. Notice how the 14th-century manual emphasizes the 'Heart of the Bow'—a lower center of gravity than the modern athletic stance. The emerald-stream indicates a 4.4° over-elevation in the drawing elbow, which leads to early fatigue. In the Mamluk tradition, the stability is rooted in the earth, not the shoulder."
                    </p>
                    <div className="flex gap-4">
                      <span className="text-[9px] font-body font-bold uppercase tracking-widest text-primary/50">Curator: Al-Rammah</span>
                      <span className="text-[9px] font-body font-bold uppercase tracking-widest text-primary/50">Dated: 24 Rajab 1445 AH</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>

        {/* Sidebar Metrics & Controls */}
        <div className="lg:col-span-4 space-y-6">
          {/* Angle Measurements Bento */}
          <div className="bg-surface-container-low p-6 border border-outline-variant/10 rounded-xl space-y-6">
            <h4 className="font-headline text-sm uppercase tracking-widest text-on-surface">Kinematic Comparison</h4>
            <div className="space-y-4">
              {/* Elbow Angle */}
              <div className="p-4 bg-surface-container-lowest rounded border border-outline-variant/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold uppercase text-on-surface-variant">Draw Elbow Alignment</span>
                  <span className="text-[10px] font-tactical text-error">+4.4° Deviation</span>
                </div>
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <div className="text-2xl font-tactical text-tertiary">162.4°</div>
                    <div className="text-[8px] uppercase text-on-surface-variant/50">Modern</div>
                  </div>
                  <div className="flex-1 border-l border-outline-variant/30 pl-4">
                    <div className="text-2xl font-tactical text-primary">158.0°</div>
                    <div className="text-[8px] uppercase text-on-surface-variant/50">Manual</div>
                  </div>
                </div>
              </div>
              {/* Spine Inclination */}
              <div className="p-4 bg-surface-container-lowest rounded border border-outline-variant/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold uppercase text-on-surface-variant">Spinal Vector</span>
                  <span className="text-[10px] font-tactical text-tertiary">Optimal Match</span>
                </div>
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <div className="text-2xl font-tactical text-tertiary">89.2°</div>
                    <div className="text-[8px] uppercase text-on-surface-variant/50">Modern</div>
                  </div>
                  <div className="flex-1 border-l border-outline-variant/30 pl-4">
                    <div className="text-2xl font-tactical text-primary">90.0°</div>
                    <div className="text-[8px] uppercase text-on-surface-variant/50">Manual</div>
                  </div>
                </div>
              </div>
              {/* Bow Grip Tension */}
              <div className="p-4 bg-surface-container-lowest rounded border border-outline-variant/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold uppercase text-on-surface-variant">Grip Pressure Distribution</span>
                  <span className="text-[10px] font-tactical text-primary">Mamluk Style</span>
                </div>
                <div className="h-2 w-full bg-surface-container-high rounded-full mt-4 overflow-hidden flex">
                  <div className="h-full bg-primary" style={{ width: '65%' }} />
                  <div className="h-full bg-tertiary" style={{ width: '25%' }} />
                  <div className="h-full bg-error" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Contextual Action Cards */}
          <div className="space-y-4">
            <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl hover:bg-primary/10 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-4">
                <Cpu className="w-6 h-6 text-primary" />
                <ArrowRight className="w-5 h-5 text-primary/30 group-hover:translate-x-1 transition-transform" />
              </div>
              <h5 className="font-headline text-lg text-primary uppercase">Calibration Assistant</h5>
              <p className="text-xs text-on-surface-variant mt-2">Adjust skeletal nodes to match 14th-century vector anchors.</p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant/10 p-6 rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-4">
                <BookOpen className="w-6 h-6 text-on-surface-variant" />
                <ArrowRight className="w-5 h-5 text-primary/30 group-hover:translate-x-1 transition-transform" />
              </div>
              <h5 className="font-headline text-lg text-on-surface uppercase">View Original Leaf</h5>
              <p className="text-xs text-on-surface-variant mt-2">Examine the high-resolution scan of the source manuscript folio.</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
