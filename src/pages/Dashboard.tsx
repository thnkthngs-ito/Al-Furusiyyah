import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Target, 
  Zap, 
  Trophy, 
  Users, 
  History, 
  PlayCircle, 
  Brain,
  ChevronRight,
  User
} from 'lucide-react';
import { SessionArchive } from '../types';

export default function Dashboard() {
  const [archives, setArchives] = useState<SessionArchive[]>([]);
  const [userName, setUserName] = useState('Archer');

  useEffect(() => {
    const savedArchives = localStorage.getItem('mamluk_archives');
    if (savedArchives) {
      setArchives(JSON.parse(savedArchives));
    }
    const savedName = localStorage.getItem('mamluk_user_name');
    if (savedName) {
      setUserName(savedName);
    }
  }, []);

  const stats = useMemo(() => {
    const totalShots = archives.reduce((acc, s) => acc + s.shots.length, 0);
    const avgAccuracy = archives.length > 0 
      ? archives.reduce((acc, s) => acc + s.avgAccuracy, 0) / archives.length 
      : 0;
    const meritPoints = Math.floor(avgAccuracy * totalShots);
    
    let level = 1;
    if (meritPoints > 5000) level = 4;
    else if (meritPoints > 2000) level = 3;
    else if (meritPoints > 500) level = 2;

    const xpToNext = (level * 1000) - (meritPoints % (level * 1000));
    const xpProgress = ((meritPoints % (level * 1000)) / (level * 1000)) * 100;

    return { totalShots, avgAccuracy, meritPoints, level, xpToNext, xpProgress };
  }, [archives]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 px-4 md:px-8 max-w-7xl mx-auto space-y-8 pb-32"
    >
      {/* Header: User Profile Greeting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-primary/10 pb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-surface-container-high border border-primary/20 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="font-headline text-2xl text-on-surface uppercase tracking-tight">Salam, {userName}</h1>
            <p className="font-tactical text-xs text-primary uppercase tracking-widest">Master of the {stats.level >= 3 ? 'Recurve' : 'Longbow'} / Rank: {stats.level >= 4 ? 'Faris' : stats.level >= 2 ? 'Agha' : 'Mubtadi'}</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-low px-4 py-2 border border-primary/10 rounded">
            <span className="block text-[10px] font-tactical text-primary uppercase">Merit Points</span>
            <span className="text-xl font-headline text-on-surface">{stats.meritPoints}</span>
          </div>
          <div className="bg-surface-container-low px-4 py-2 border border-primary/10 rounded">
            <span className="block text-[10px] font-tactical text-primary uppercase">Global Rank</span>
            <span className="text-xl font-headline text-on-surface">#102</span>
          </div>
        </div>
      </div>

      {/* Hero HUD Section: Mastery & Active Quest */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Mastery Level Module */}
        <Link to="/profile" className="lg:col-span-4 relative overflow-hidden group block">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
          <div className="p-6 bg-surface-container-low gold-leaf-border relative z-10 h-full flex flex-col justify-between group-hover:bg-surface-container-high transition-colors">
            <div>
              <div className="flex justify-between items-start mb-8">
                <span className="font-tactical text-[10px] text-primary tracking-widest uppercase">System Core / Rank</span>
                <Shield className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              </div>
              <h2 className="font-headline text-4xl text-on-surface mb-1">Level 0{stats.level}</h2>
              <p className="text-primary font-tactical uppercase tracking-widest text-sm mb-6">Archery Mastery</p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-[10px] font-tactical uppercase text-on-surface-variant tracking-tighter">
                <span>Experience to 0{stats.level + 1}</span>
                <span className="text-primary">{stats.meritPoints % (stats.level * 1000)} / {stats.level * 1000} XP</span>
              </div>
              <div className="h-1 bg-surface-container-highest w-full relative overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.xpProgress}%` }}
                  className="absolute inset-y-0 left-0 bg-primary shadow-[0_0_10px_rgba(242,202,80,0.5)]" 
                />
              </div>
            </div>
          </div>
        </Link>

        {/* Maidan Quest Module */}
        <div className="lg:col-span-8 relative group">
          <div className="absolute inset-0 bg-surface-container-low gold-leaf-border opacity-50" />
          <div className="relative h-full min-h-[320px] flex flex-col overflow-hidden">
            <img 
              className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700" 
              src="https://picsum.photos/seed/maidan/1200/800"
              alt="Maidan"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/60 to-transparent" />
            <div className="relative z-10 p-8 mt-auto">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
                <span className="font-tactical text-[10px] text-tertiary tracking-widest uppercase">Active Field Operation</span>
              </div>
              <h3 className="font-headline text-3xl text-on-surface mb-2 uppercase">The Maidan of Fustat</h3>
              <p className="text-on-surface-variant max-w-md text-sm mb-6 leading-relaxed">Refining the release mechanics at varying distances under high-noon thermal stress. Mastery of the thumb-draw is required for progression.</p>
              <div className="flex flex-wrap items-center gap-8">
                <div className="flex flex-col">
                  <span className="text-[10px] text-primary uppercase font-tactical mb-1">Status</span>
                  <span className="text-xl font-headline">85% <span className="text-sm font-body text-on-surface-variant">Complete</span></span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-primary uppercase font-tactical mb-1">Time Remaining</span>
                  <span className="text-xl font-headline">04:12:00</span>
                </div>
                <Link to="/training" className="ml-auto px-6 py-2 bg-primary text-on-primary font-tactical text-[12px] uppercase font-bold tracking-widest hover:opacity-90 transition-opacity active:scale-95">
                  Resume Trial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section: AI Advisor & Spiritual Guidance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* AI al-Rami Quick Access */}
        <div className="md:col-span-1 bg-surface-container-low gold-leaf-border p-6 flex flex-col justify-between items-center text-center bg-gradient-to-b from-surface-container-high/30 to-transparent">
          <div className="w-20 h-20 rounded-full border border-primary/20 flex items-center justify-center relative mb-4">
            <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-[spin_4s_linear_infinite]" />
            <Brain className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h4 className="font-headline text-lg text-on-surface mb-1 uppercase">AI al-Rami</h4>
            <p className="text-xs text-on-surface-variant font-body px-4 leading-snug mb-6">Ballistic precision engine & posture correction algorithm active.</p>
          </div>
          <Link 
            to="/analysis"
            className="w-full py-3 border border-primary/50 text-primary font-tactical text-[10px] uppercase tracking-[0.2em] hover:bg-primary/10 transition-colors active:scale-95 flex items-center justify-center"
          >
            Run AR Diagnostics
          </Link>
        </div>

        {/* Spiritual Daily Content */}
        <Link to="/library" className="md:col-span-2 bg-surface-container-low glass-panel gold-leaf-border relative overflow-hidden group block">
          <div className="absolute -right-16 -top-16 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-700">
            <History className="w-[240px] h-[240px]" />
          </div>
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-headline text-xl text-primary tracking-wide uppercase group-hover:text-primary-container transition-colors">Spiritual Daily Calibrations</h4>
              <span className="text-[10px] font-tactical text-on-surface-variant uppercase">Rabi Al-Thani 14</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-tactical text-primary uppercase block mb-1">The Hadith (Guidance)</label>
                  <p className="text-sm italic font-body text-on-surface leading-relaxed">"Practice archery and practice riding, and that you should practice archery is more beloved to me."</p>
                </div>
                <div>
                  <label className="text-[10px] font-tactical text-primary uppercase block mb-1">The Niyyah (Intention)</label>
                  <p className="text-sm font-body text-on-surface">To refine the self through the discipline of the string and the focus of the eye.</p>
                </div>
              </div>
              <div className="bg-surface-container-highest/40 p-5 border-l-2 border-primary/40">
                <label className="text-[10px] font-tactical text-primary uppercase block mb-1">The Doa (Supplication)</label>
                <p className="text-sm font-body text-on-surface leading-relaxed font-medium">"O Allah, direct me to the truth and strengthen my aim."</p>
                <div className="mt-4 flex gap-4 text-primary cursor-pointer hover:text-primary/80 transition-colors">
                  <PlayCircle className="w-5 h-5" />
                  <span className="text-[10px] font-tactical uppercase tracking-widest mt-1">Listen to Recitation</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Bento Grid: Secondary Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface-container gold-leaf-border p-4 flex flex-col justify-between aspect-square md:aspect-auto">
          <Zap className="w-5 h-5 text-primary-container" />
          <div>
            <div className="text-2xl font-headline text-on-surface">{Math.floor(stats.avgAccuracy)}%</div>
            <div className="text-[10px] font-tactical text-on-surface-variant uppercase">Release Accuracy</div>
          </div>
        </div>
        <div className="bg-surface-container gold-leaf-border p-4 flex flex-col justify-between">
          <History className="w-5 h-5 text-primary-container" />
          <div>
            <div className="text-2xl font-headline text-on-surface">{stats.totalShots}</div>
            <div className="text-[10px] font-tactical text-on-surface-variant uppercase">Total Shots</div>
          </div>
        </div>
        <div className="bg-surface-container gold-leaf-border p-4 flex flex-col justify-between">
          <Trophy className="w-5 h-5 text-primary-container" />
          <div>
            <div className="text-2xl font-headline text-on-surface">0{stats.level}</div>
            <div className="text-[10px] font-tactical text-on-surface-variant uppercase">Ijazas Earned</div>
          </div>
        </div>
        <div className="bg-surface-container gold-leaf-border p-4 flex flex-col justify-between">
          <Users className="w-5 h-5 text-primary-container" />
          <div>
            <div className="text-2xl font-headline text-on-surface">12th</div>
            <div className="text-[10px] font-tactical text-on-surface-variant uppercase">Global Ranking</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
