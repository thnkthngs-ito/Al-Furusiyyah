import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Medal, 
  MapPin, 
  Verified, 
  BookOpen, 
  Locate, 
  Unlock, 
  Star, 
  Lock, 
  EyeOff,
  Compass,
  ChevronLeft,
  Sparkles,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { getHeritageInsight } from '../services/heritageService';

export default function QuestMap() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<{insight: string, quote: string, source: string} | null>(null);
  const [questProgress, setQuestProgress] = useState(() => {
    const saved = localStorage.getItem('mamluk_quest_progress');
    return saved ? JSON.parse(saved) : { stances: 60, foundation: 100, silent: 0 };
  });

  const handleScan = async () => {
    setIsScanning(true);
    try {
      const result = await getHeritageInsight("Sector: The Great Library", "The archer is scanning the tactical map for hidden Mamluk secrets.");
      setScanResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsScanning(false);
    }
  };
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 pt-24 pb-32 max-w-2xl mx-auto px-4"
    >
      {/* Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="calligraphic-watermark">الفارس</div>
        <div className="absolute top-0 left-1/4 h-full holographic-line" />
        <div className="absolute top-0 right-1/4 h-full holographic-line" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/40 to-surface pointer-events-none" />
      </div>

      {/* Map Header */}
      <header className="mb-16 text-center relative z-10">
        <div className="flex justify-center mb-6 gap-4">
          <Link to="/caravan" className="px-4 py-1.5 bg-surface-container-high border border-primary/20 text-primary font-tactical text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-surface-container-highest transition-all flex items-center gap-2">
            <ChevronLeft className="w-3 h-3" />
            Back to Leaderboard
          </Link>
          <button 
            onClick={handleScan}
            disabled={isScanning}
            className="px-4 py-1.5 bg-primary/10 border border-primary/40 text-primary font-tactical text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-primary/20 transition-all flex items-center gap-2"
          >
            {isScanning ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
            Scan Sector
          </button>
        </div>
        
        <AnimatePresence>
          {scanResult && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-8 bg-primary/10 border border-primary/30 p-4 rounded-xl text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <Compass className="w-12 h-12 text-primary" />
              </div>
              <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2 flex items-center gap-2">
                <AlertCircle className="w-3 h-3" />
                Tactical Echo Detected
              </h4>
              <p className="text-xs text-on-surface/90 leading-relaxed mb-2">{scanResult.insight}</p>
              <p className="text-[10px] italic text-on-surface-variant">"{scanResult.quote}" — {scanResult.source}</p>
              <button 
                onClick={() => setScanResult(null)}
                className="mt-3 text-[8px] font-bold uppercase text-primary hover:underline"
              >
                Dismiss Scan
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="font-tactical text-primary text-[10px] uppercase tracking-[0.4em] mb-2">Operation: Furusiyya Restoration</p>
        <h1 className="font-headline font-bold text-4xl text-on-surface tracking-tight uppercase">Archive's Quest Map</h1>
        <div className="mt-4 flex justify-center items-center gap-4">
          <div className="h-[1px] w-12 bg-primary/20" />
          <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-high border border-primary/20 rounded-full">
            <MapPin className="w-3.5 h-3.5 text-primary fill-primary" />
            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Sector: The Great Library</span>
          </div>
          <div className="h-[1px] w-12 bg-primary/20" />
        </div>
      </header>

      {/* Vertical Map Structure */}
      <div className="relative flex flex-col items-center z-10">
        {/* Central Golden Path */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary/30 to-transparent" />

        {/* Start Node */}
        <div className="relative z-20 mb-20 group">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-surface-container-highest border-2 border-tertiary flex items-center justify-center shadow-[0_0_20px_rgba(88,231,170,0.2)]">
              <Verified className="w-8 h-8 text-tertiary fill-tertiary" />
            </div>
            <div className="absolute left-20 top-2 w-48 text-left bg-surface-container-low border-l-2 border-tertiary p-3">
              <h3 className="font-headline font-bold text-sm text-on-surface uppercase">The Foundation</h3>
              <p className="font-tactical text-[10px] text-tertiary/80 uppercase">Complete: 5/5 Deciphered</p>
            </div>
          </div>
        </div>

            {/* Active Quest Node */}
            <div className="relative z-20 mb-24 w-full flex justify-center">
              {/* Path Glow Effect */}
              <div className="absolute -top-20 h-20 w-[4px] bg-primary shadow-[0_0_15px_#f2ca50]" />
              <div className="relative flex flex-col items-center max-w-sm w-full">
                {/* The Node */}
                <Link to="/library/investigation" className="w-20 h-20 rounded-md bg-surface border border-primary flex items-center justify-center shadow-[0_0_30px_rgba(242,202,80,0.3)] animate-pulse mb-6 rotate-45 group cursor-pointer overflow-hidden">
                  <div className="-rotate-45 flex items-center justify-center">
                    <BookOpen className="w-10 h-10 text-primary" />
                  </div>
                </Link>
                {/* Tactical Card */}
                <div className="w-full bg-surface-container-low border border-primary/20 p-5 rounded-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Locate className="w-10 h-10" />
                  </div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="font-headline font-bold text-xl text-primary uppercase tracking-tight">The 12 Stances</h2>
                  <p className="text-xs text-on-surface-variant font-tactical italic">Furusiyya Kinetic Repository</p>
                </div>
                <div className="px-2 py-1 bg-primary/10 border border-primary/30 rounded text-[9px] font-bold text-primary">ACTIVE</div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Progress</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary">3/5 Segments Deciphered</span>
                </div>
                <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${questProgress.stances}%` }}
                    className="h-full bg-gradient-to-r from-primary to-primary-container" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-outline-variant/30">
                  <div>
                    <p className="text-[8px] uppercase tracking-widest text-on-surface-variant mb-1">Requirement</p>
                    <div className="flex items-center gap-1">
                      <Unlock className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-bold text-on-surface">Faris Access</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest text-on-surface-variant mb-1">Merit Rewards</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-tertiary fill-tertiary" />
                      <span className="text-[10px] font-bold text-on-surface">+200 Furusiyya</span>
                    </div>
                  </div>
                </div>
                <Link to="/library/investigation" className="block w-full py-3 bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold text-xs uppercase tracking-widest rounded-md hover:shadow-[0_0_15px_rgba(242,202,80,0.4)] transition-all text-center">
                  Deploy Tactical Analyzer
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Future Quest Node: The Silent Release */}
        <div className="relative z-20 mb-20 group">
          <div className="flex flex-col items-center">
            {/* Connection Line */}
            <div className="absolute -top-20 h-20 w-[1px] bg-primary/20" />
            <div className="w-14 h-14 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity">
              <Lock className="w-6 h-6 text-outline" />
            </div>
            <div className="absolute right-16 top-1 w-44 text-right bg-surface-container-low/50 backdrop-blur-sm border-r-2 border-outline-variant p-3">
              <h3 className="font-headline font-bold text-sm text-on-surface-variant uppercase">The Silent Release</h3>
              <p className="font-tactical text-[10px] text-outline uppercase tracking-tighter">Locked: Complete 12 Stances</p>
            </div>
          </div>
        </div>

        {/* Future Quest Node: The Sultan's Draw */}
        <div className="relative z-20 mb-20 group">
          <div className="flex flex-col items-center">
            <div className="absolute -top-20 h-20 w-[1px] bg-primary/10" />
            <div className="w-14 h-14 rounded-full bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-center opacity-30">
              <EyeOff className="w-6 h-6 text-outline" />
            </div>
            <div className="absolute left-16 top-1 w-44 text-left p-3">
              <h3 className="font-headline font-bold text-sm text-outline-variant uppercase">The Sultan's Draw</h3>
              <p className="font-tactical text-[10px] text-outline-variant/50 uppercase tracking-tighter">Requires Mastery Tier III</p>
            </div>
          </div>
        </div>

        {/* Environment Visualization Card (Bento Style) */}
        <section className="mt-12 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface-container-low border border-outline-variant/20 rounded-lg p-6 relative overflow-hidden min-h-[200px] group">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1BjXTjZlWEssVXQplHRs68z6a9v9Fsrj01pWLurFdApQA7K7rpJoagYvD-1ViAEUs1_zzv0veqhdjggQMt2e0Vn-JcHAlnZCC5Vb6uYqnIITyTHAdcBIFZQnpYI9WCe1KeENkxP_ucl0l-WvRr68siNBiKYDWdyDzWjKWVbX1zHqf74oN0z4ERifyvFm68UgRhTpxBbk0-uk2_OQfrHS0GqfYr8IQqG8LBqRFrl4KW8OULCiX1HgCOCiCKYbfthT0ctOClKCpQNM"
              alt="Ancient Library"
              className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <span className="font-tactical text-[9px] uppercase tracking-widest text-primary mb-2 block">Environment Data</span>
                <h4 className="font-headline font-bold text-lg text-on-surface uppercase">The Great Repository</h4>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">System scan reveals 14,000 intact codices. Tactical extraction recommended for Tier 2 nodes.</p>
            </div>
          </div>
          <div className="bg-surface-container-high border border-primary/10 rounded-lg p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
                <span className="text-[10px] font-bold text-on-surface uppercase tracking-widest">Mastery Level</span>
              </div>
              <span className="text-xl font-headline font-bold text-primary">LVL 08</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                <span>Sakinah Index</span>
                <span>78%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-lowest rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '78%' }}
                  className="h-full bg-tertiary" 
                />
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-on-surface-variant pt-2">
                <span>Tactical Focus</span>
                <span>42%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-lowest rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '42%' }}
                  className="h-full bg-secondary" 
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
