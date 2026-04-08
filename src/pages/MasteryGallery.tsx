import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Medal, 
  Target, 
  Verified, 
  Send, 
  Fingerprint 
} from 'lucide-react';
import { SessionArchive } from '../types';

export default function MasteryGallery() {
  const [archives, setArchives] = useState<SessionArchive[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('mamluk_archives');
    if (saved) {
      setArchives(JSON.parse(saved));
    }
  }, []);

  const stats = useMemo(() => {
    const totalShots = archives.reduce((acc, s) => acc + s.shots.length, 0);
    const avgAccuracy = archives.length > 0 
      ? archives.reduce((acc, s) => acc + s.avgAccuracy, 0) / archives.length 
      : 0;
    const meritPoints = Math.floor(avgAccuracy * totalShots);
    
    let rank = "Mubtadi";
    let level = 1;
    let progress = 0;

    if (meritPoints > 5000) {
      rank = "Faris";
      level = 3;
      progress = Math.min(100, (meritPoints - 5000) / 50);
    } else if (meritPoints > 1000) {
      rank = "Agha";
      level = 2;
      progress = ((meritPoints - 1000) / 4000) * 100;
    } else {
      progress = (meritPoints / 1000) * 100;
    }

    return { totalShots, avgAccuracy, meritPoints, rank, level, progress };
  }, [archives]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-background text-on-background font-body min-h-screen pb-32"
    >
      {/* Hero / Header Section */}
      <header className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none select-none">
          <div className="calligraphic-bg text-[20vw] absolute -top-10 -left-10 font-bold leading-none text-primary uppercase">
            الفارس
          </div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto text-center md:text-left">
          <p className="font-tactical text-primary uppercase tracking-[0.4em] text-xs mb-4">The Digital Curator Presents</p>
          <h2 className="font-headline text-5xl md:text-7xl font-bold text-on-surface tracking-tight mb-6 uppercase">Diwan al-Ijaza</h2>
          <p className="font-body text-on-surface-variant max-w-2xl leading-relaxed text-lg border-l-2 border-primary/20 pl-6">
            The Hall of Mastery. Here, your tactical lineage is inscribed. Every certificate is a testament to the discipline of the bow and the spirit of the Furusiyya.
          </p>
        </div>
      </header>

      {/* Mastery Action */}
      <section className="max-w-5xl mx-auto px-6 mb-16">
        <div className="bg-surface-container-low border border-primary/20 p-1 relative group overflow-hidden">
          <div className="absolute inset-0 parchment-texture" />
          <div className="bg-surface p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div>
              <h3 className="font-headline text-2xl text-primary mb-2 uppercase">Immortalize Your Progress</h3>
              <p className="font-body text-sm text-on-surface-variant">Export your high-fidelity ijazas to the global caravan.</p>
            </div>
            <button className="bg-primary text-on-primary px-8 py-4 font-tactical font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(242,202,80,0.4)] transition-all flex items-center gap-3">
              Share Your Mastery
              <Send className="w-5 h-5 fill-on-primary" />
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Grid (Bento Style) */}
      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 pb-12">
        {/* Primary Ijaza: Faris Rank (Large) */}
        <div className={`md:col-span-8 group relative aspect-[4/3] md:aspect-auto md:h-[600px] overflow-hidden bg-surface-container-low border border-outline-variant/30 transition-all ${stats.level < 3 ? 'grayscale opacity-50' : ''}`}>
          <div className="absolute inset-0 parchment-texture" />
          <div className="absolute inset-0 opacity-20">
            <img 
              src="https://picsum.photos/seed/certificate/1200/800"
              alt="Certificate Background" 
              className="w-full h-full object-cover mix-blend-overlay"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Gold Frame */}
          <div className="absolute inset-8 border border-primary/40 pointer-events-none" />
          <div className="absolute inset-10 border border-primary/10 pointer-events-none" />
          <div className="relative h-full flex flex-col items-center justify-center p-12 text-center">
            <div className="mb-6">
              <div className="w-24 h-24 rounded-full border-2 border-primary gold-shimmer flex items-center justify-center shadow-[0_0_30px_rgba(242,202,80,0.3)]">
                <Award className="w-12 h-12 text-on-primary fill-on-primary" />
              </div>
            </div>
            <h4 className="font-tactical text-primary-container text-sm tracking-[0.5em] uppercase mb-4">Certificate of Supreme Mastery</h4>
            <h3 className="font-headline text-6xl md:text-8xl text-on-surface mb-6 uppercase tracking-tighter">Faris</h3>
            <div className="h-px w-32 bg-primary/40 mb-6" />
            <p className="font-body italic text-on-surface-variant max-w-md text-lg mb-12">
              "The arrow follows the heart before the eye. Granted for absolute precision in the Triple-Shot Sequence."
            </p>
            {stats.level < 3 && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-20">
                <div className="text-center">
                  <Fingerprint className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="font-tactical text-primary uppercase tracking-widest">Locked: Reach 5000 MP</p>
                </div>
              </div>
            )}
            <div className="flex gap-12 mt-auto">
              <div className="text-left">
                <p className="font-tactical text-[10px] uppercase text-primary tracking-widest">Master Archer</p>
                <p className="font-body text-on-surface font-semibold tracking-wider">Malik al-Zahir</p>
              </div>
              <div className="text-left">
                <p className="font-tactical text-[10px] uppercase text-primary tracking-widest">Status</p>
                <p className="font-body text-on-surface font-semibold tracking-wider">{stats.level >= 3 ? 'Authenticated' : 'Pending'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Rank: Agha */}
        <div className={`md:col-span-4 group relative min-h-[400px] overflow-hidden bg-surface-container-low border border-outline-variant/30 flex flex-col transition-all ${stats.level < 2 ? 'grayscale opacity-50' : ''}`}>
          <div className="absolute inset-0 parchment-texture" />
          <div className="p-8 relative z-10">
            <div className="flex justify-between items-start mb-12">
              <Medal className="w-8 h-8 text-primary" />
              <span className="font-tactical text-[10px] text-on-surface-variant uppercase tracking-widest">Level 02 Mastery</span>
            </div>
            <h4 className="font-headline text-4xl text-on-surface mb-2 uppercase">Agha</h4>
            <p className="font-body text-sm text-on-surface-variant mb-8">Commander of the Volley. Mastery of group tactical positioning and synchronized fire.</p>
            <div className="mt-auto pt-12">
              <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: stats.level >= 2 ? '100%' : '0%' }}
                  className="bg-primary h-full gold-shimmer" 
                />
              </div>
              <p className="text-[10px] font-tactical text-primary mt-2 uppercase tracking-widest">
                {stats.level >= 2 ? 'Authenticated' : 'Locked: 1000 MP'}
              </p>
            </div>
          </div>
          <div className="mt-auto h-48 relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
            <img 
              src="https://picsum.photos/seed/agha/400/300"
              alt="Archer silhouette" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent" />
          </div>
        </div>

        {/* Secondary Rank: Mubtadi */}
        <div className="md:col-span-4 group relative min-h-[400px] overflow-hidden bg-surface-container-low border border-outline-variant/30 flex flex-col">
          <div className="absolute inset-0 parchment-texture" />
          <div className="p-8 relative z-10">
            <div className="flex justify-between items-start mb-12">
              <Target className="w-8 h-8 text-primary" />
              <span className="font-tactical text-[10px] text-on-surface-variant uppercase tracking-widest">Level 01 Mastery</span>
            </div>
            <h4 className="font-headline text-4xl text-on-surface mb-2 uppercase">Mubtadi</h4>
            <p className="font-body text-sm text-on-surface-variant mb-8">The Seeker. Awarded for fundamental form and the successful release of one thousand arrows.</p>
          </div>
          <div className="mt-auto p-8 relative z-10 border-t border-primary/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary">
                <Verified className="w-6 h-6 fill-primary" />
              </div>
              <div>
                <p className="text-[10px] font-tactical text-primary uppercase">Registry Key</p>
                <p className="text-xs font-mono text-on-surface-variant uppercase">ID: FUR-{stats.meritPoints}-X</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats / Repository Bento Item */}
        <div className="md:col-span-8 bg-surface-container-high border border-primary/20 relative overflow-hidden p-1 rounded-lg">
          <div className="bg-surface p-8 h-full flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h5 className="font-tactical text-xs text-primary uppercase tracking-[0.2em] mb-4">Mastery Statistics</h5>
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <span className="font-body text-on-surface-variant uppercase">Ijazas Earned</span>
                  <span className="font-headline text-3xl text-primary">0{stats.level}</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="font-body text-on-surface-variant uppercase">Total Shots</span>
                  <span className="font-headline text-3xl text-on-surface">{stats.totalShots}</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="font-body text-on-surface-variant uppercase">Merit Points</span>
                  <span className="font-headline text-3xl text-tertiary">{stats.meritPoints}</span>
                </div>
              </div>
            </div>
            <div className="flex-1 bg-surface-container-low p-6 flex flex-col justify-center rounded-lg">
              <p className="font-tactical text-[10px] text-primary uppercase mb-4">Upcoming Mastery: {stats.level === 1 ? 'Agha' : stats.level === 2 ? 'Faris' : 'Ustadh'}</p>
              <div className="flex items-center justify-between mb-2">
                <span className="font-headline text-xl text-on-surface uppercase">{stats.rank}</span>
                <span className="text-xs text-on-surface-variant uppercase">{Math.floor(stats.progress)}% Progress</span>
              </div>
              <div className="w-full bg-surface-container-highest h-2 rounded-full mb-6">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.progress}%` }}
                  className="bg-primary h-full" 
                />
              </div>
              <button className="w-full border border-primary/30 text-primary py-3 font-tactical uppercase text-xs tracking-widest hover:bg-primary/5 transition-all">
                View Requirements
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Desktop Floating Decorative Element */}
      <div className="hidden lg:block fixed right-10 bottom-10 z-10">
        <div className="w-32 h-32 border border-primary/20 rotate-45 flex items-center justify-center bg-surface-container-low backdrop-blur-md">
          <div className="w-24 h-24 border border-primary/40 -rotate-45 flex items-center justify-center">
            <Fingerprint className="w-10 h-10 text-primary" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
