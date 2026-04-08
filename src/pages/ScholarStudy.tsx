import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  History, 
  BookOpen, 
  Ruler, 
  LineChart, 
  Languages, 
  Share, 
  ZoomIn, 
  User,
  Sparkles,
  Fingerprint,
  ChevronLeft,
  Send,
  Loader2
} from 'lucide-react';
import { getHeritageInsight } from '../services/heritageService';

export default function ScholarStudy() {
  const [query, setQuery] = useState('');
  const [isAsking, setIsAsking] = useState(false);
  const [aiInsight, setAiInsight] = useState<{insight: string, quote: string, source: string} | null>(null);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setIsAsking(true);
    try {
      const result = await getHeritageInsight(query, "Viewing Folio 42r: The Manual of Archery Excellence");
      setAiInsight(result);
      setQuery('');
    } catch (error) {
      console.error(error);
    } finally {
      setIsAsking(false);
    }
  };
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16 pb-20 md:pb-0 min-h-screen flex flex-col md:flex-row"
    >
      <div className="lg:hidden flex items-center gap-4 p-4 bg-surface-container-low border-b border-outline-variant/10">
        <Link to="/library" className="p-2 bg-surface-container-high border border-primary/20 text-primary rounded-full hover:bg-surface-container-highest transition-all">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <h2 className="text-on-surface font-headline text-sm uppercase">Scholar's Study</h2>
      </div>

      {/* Left Sidebar: Research Progress (Desktop Only) */}
      <aside className="hidden lg:flex flex-col w-72 p-6 bg-surface-container-lowest border-r border-outline-variant/10">
        <div className="mb-8">
          <h2 className="font-headline text-primary text-xs uppercase tracking-[0.2em] mb-4">Research Progress</h2>
          <div className="space-y-6">
            <div className="relative pt-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Manual Decryption</span>
                <span className="text-[10px] font-bold text-primary">74%</span>
              </div>
              <div className="overflow-hidden h-1 mb-4 text-xs flex rounded bg-surface-container-high">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '74%' }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-primary to-secondary" 
                />
              </div>
            </div>
            <div className="relative pt-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Tactical Analysis</span>
                <span className="text-[10px] font-bold text-tertiary">100%</span>
              </div>
              <div className="overflow-hidden h-1 mb-4 text-xs flex rounded bg-surface-container-high">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-tertiary" 
                />
              </div>
            </div>
          </div>
        </div>
        <nav className="space-y-1">
          <div className="p-3 bg-surface-container-high gold-leaf-border rounded-lg flex items-center gap-3">
            <History className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Kitāb al-makhzūn</span>
          </div>
          <div className="p-3 hover:bg-surface-container-low transition-all rounded-lg flex items-center gap-3 opacity-60">
            <Ruler className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Bow Geometry</span>
          </div>
          <div className="p-3 hover:bg-surface-container-low transition-all rounded-lg flex items-center gap-3 opacity-60">
            <LineChart className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Trajectory Logs</span>
          </div>
        </nav>
        <div className="mt-auto p-4 bg-primary/5 gold-leaf-border rounded-xl">
          <p className="text-[10px] text-primary/70 uppercase tracking-widest mb-2">Current Insight</p>
          <p className="text-xs text-on-surface/80 leading-relaxed italic">"The grip of the bow is like the heart of the warrior: firm but not rigid."</p>
        </div>
      </aside>

      {/* Central Manuscript Viewer */}
      <section className="flex-1 bg-surface-dim relative overflow-hidden flex flex-col">
        {/* Manuscript Canvas */}
        <div className="flex-1 p-4 md:p-12 overflow-y-auto no-scrollbar">
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-[3/4] bg-surface-container-lowest gold-leaf-border shadow-2xl rounded-sm p-8 md:p-16 manuscript-scanline">
              {/* Holographic Overlay Elements */}
              <div className="absolute top-4 left-4 flex gap-2">
                <div className="w-1 h-1 bg-primary rounded-full animate-pulse" />
                <div className="w-1 h-1 bg-primary rounded-full animate-pulse delay-75" />
                <div className="w-1 h-1 bg-primary rounded-full animate-pulse delay-150" />
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <span className="font-headline text-4xl text-on-surface select-none">الفـُروسية</span>
              </div>
              {/* Content */}
              <div className="relative z-10 space-y-8">
                <header className="border-b border-primary/10 pb-6">
                  <h3 className="font-headline text-3xl text-primary tracking-tighter uppercase">The Manual of Archery Excellence</h3>
                  <p className="text-on-surface-variant font-tactical text-[10px] uppercase tracking-[0.4em] mt-2">Folio 42r • Tactical Formations</p>
                </header>
                <article className="prose prose-invert max-w-none">
                  <p className="text-lg md:text-xl text-on-surface/90 font-light leading-loose">
                    In the art of the bow, the <span className="bg-primary/20 text-primary px-1 cursor-help gold-leaf-border">Sultan’s Draw</span> represents the pinnacle of Mamluk efficiency. It requires a synchronization of the breath with the release of the arrow, ensuring that the spirit of the archer travels with the projectile. 
                  </p>
                  <div className="my-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="relative group">
                      <div className="absolute -inset-1 bg-primary/10 blur opacity-25 group-hover:opacity-50 transition" />
                      <div className="relative bg-surface-container-high p-2 gold-leaf-border">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKcPLczOeW_dYUphWGogxuTzaH8d0ArSijunWNX3PNt6N1WpBYftO-xa3BpepePvJAJ3KbWcpbEGwf4iqNhPoeItDBPXBi08ZRCb5kxLRBbwu9TKCTlngHi_gtWNcE5uAJ0YHoXeFU0k5_SbmDXIUR4Kr8eXOGbacu1DARXjvgs6tsCYPjkdqYcBWkz5YHBsxGLqMdP7excJE75onH4XiXIx5JURC08l-nmiSyOxIjjoj228QUmwLidnlbMXg3FXDYNc9vrVw5aWQ"
                          alt="Manuscript illustration"
                          className="w-full grayscale brightness-75 contrast-125 mix-blend-lighten"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-primary/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="w-8 h-8 text-primary scale-150" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-headline text-secondary text-sm uppercase tracking-widest">Tactical Annotation</h4>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        Note the 45-degree angle of the thumb lock. This specific technique allowed for rapid succession firing during the high-speed cavalry maneuvers characteristic of the 13th-century vanguard.
                      </p>
                      <div className="flex gap-2">
                        <span className="bg-surface-container-highest text-[10px] text-primary px-2 py-1 rounded-sm border border-primary/10">THUMB LOCK</span>
                        <span className="bg-surface-container-highest text-[10px] text-primary px-2 py-1 rounded-sm border border-primary/10">CALIBRATION</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-lg md:text-xl text-on-surface/90 font-light leading-loose">
                    The archer must treat the distance not as a gap to be bridged, but as a path already completed. By the time the string is released, the target has already been met in the realm of the mind.
                  </p>
                </article>
              </div>
              {/* Scrolled Parchment Edge Detail */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-surface-container-lowest to-transparent" />
            </div>
          </div>
        </div>
        {/* Contextual HUD Bar */}
        <div className="h-16 bg-surface-container-low/90 backdrop-blur-md border-t border-outline-variant/10 px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 text-primary hover:text-secondary transition-colors">
              <Languages className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Toggle Script</span>
            </button>
            <button className="flex items-center gap-2 text-primary hover:text-secondary transition-colors">
              <Share className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Export Insight</span>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-on-surface-variant font-medium uppercase">Zoom: 100%</span>
            <div className="w-32 h-1 bg-surface-container-high rounded-full overflow-hidden">
              <div className="w-1/2 h-full bg-primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Right Sidebar: Contextual Wisdom */}
      <aside className="w-full md:w-80 bg-surface-container-lowest border-l border-outline-variant/10 p-6 space-y-8 flex flex-col">
        <div className="flex-grow space-y-8 overflow-y-auto no-scrollbar">
          <div>
            <h2 className="font-headline text-primary text-xs uppercase tracking-[0.2em] mb-6 flex items-center justify-between">
              Contextual Wisdom
              <Sparkles className="w-4 h-4" />
            </h2>
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                {aiInsight ? (
                  <motion.div 
                    key="ai-insight"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-primary/10 p-4 rounded-lg border border-primary/30 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-2 opacity-10">
                      <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <h5 className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">Scholar's Response</h5>
                    <p className="text-xs text-on-surface/90 leading-relaxed mb-3">
                      {aiInsight.insight}
                    </p>
                    <div className="pt-3 border-t border-primary/20 italic text-[10px] text-on-surface-variant">
                      "{aiInsight.quote}"
                      <span className="block mt-1 font-bold">— {aiInsight.source}</span>
                    </div>
                    <button 
                      onClick={() => setAiInsight(null)}
                      className="mt-4 text-[8px] uppercase font-bold text-primary hover:underline"
                    >
                      Clear Insight
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <div className="bg-surface-container-low p-4 rounded-lg gold-leaf-border relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <History className="w-12 h-12" />
                      </div>
                      <h5 className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-2">Historical Parallel</h5>
                      <p className="text-xs text-on-surface/80 leading-relaxed">
                        This draw technique was famously used at the Battle of Ain Jalut (1260), allowing Mamluk archers to neutralize the Mongol vanguard at extreme range.
                      </p>
                    </div>
                    <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/10 relative overflow-hidden">
                      <h5 className="text-[10px] font-bold text-tertiary uppercase tracking-widest mb-2">Physics Engine Analysis</h5>
                      <p className="text-xs text-on-surface/80 leading-relaxed">
                        Simulated velocity increases by 14% when the Sultan's Draw is executed with a 2-second breath hold. Impact kinetic energy measured at 112 Joules.
                      </p>
                    </div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-outline-variant/10 space-y-4">
          <div className="relative">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
              placeholder="Ask the Scholar..."
              className="w-full bg-surface-container-high border border-outline-variant/20 rounded-lg py-3 pl-4 pr-10 text-xs font-tactical uppercase tracking-widest focus:outline-none focus:border-primary/50 transition-all placeholder:text-outline-variant/50"
            />
            <button 
              onClick={handleAsk}
              disabled={isAsking || !query.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-primary disabled:opacity-30"
            >
              {isAsking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </div>
          <button className="w-full py-3 bg-gradient-to-tr from-primary to-primary-container text-on-primary font-bold text-xs uppercase tracking-[0.2em] rounded transition-all hover:brightness-110 active:scale-[0.98] shadow-lg shadow-primary/10">
            Initiate Range Calibration
          </button>
        </div>
      </aside>

      {/* Floating Action Button (Contextual) */}
      <button className="fixed bottom-24 right-6 md:bottom-8 md:right-8 w-14 h-14 rounded-full bg-primary text-on-primary shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-40">
        <Fingerprint className="w-6 h-6" />
      </button>
    </motion.div>
  );
}
