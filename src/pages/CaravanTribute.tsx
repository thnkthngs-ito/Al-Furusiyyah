import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Share, Users, Sparkles, Award, Sprout, Target, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SessionArchive } from '../types';

export default function CaravanTribute() {
  const [archives, setArchives] = useState<SessionArchive[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('mamluk_archives');
    if (saved) {
      setArchives(JSON.parse(saved));
    }
  }, []);

  const latestSession = useMemo(() => {
    if (archives.length === 0) return null;
    return archives[archives.length - 1];
  }, [archives]);

  const stats = useMemo(() => {
    const totalShots = archives.reduce((acc, s) => acc + s.shots.length, 0);
    const avgAccuracy = archives.length > 0 
      ? archives.reduce((acc, s) => acc + s.avgAccuracy, 0) / archives.length 
      : 0;
    const meritPoints = Math.floor(avgAccuracy * totalShots);
    
    let rank = "MUBTADI";
    if (meritPoints > 5000) rank = "FARIS";
    else if (meritPoints > 1000) rank = "AGHA";

    return { totalShots, avgAccuracy, meritPoints, rank };
  }, [archives]);

  const gifts = [
    {
      id: 1,
      user: 'Layla_Archery',
      time: '2m ago',
      message: 'Your stability at the 70m mark is legendary. Acceptance of this mastery.',
      type: 'Sakinah Gift: Flow State',
      icon: Sparkles,
      color: 'text-tertiary',
      avatar: 'https://picsum.photos/seed/layla/100/100'
    },
    {
      id: 2,
      user: 'Malik_Al_Asad',
      time: '15m ago',
      message: `The rank of ${stats.rank} is well earned. The caravan grows stronger.`,
      type: 'Merit Honor',
      icon: Award,
      color: 'text-primary',
      avatar: 'https://picsum.photos/seed/malik/100/100'
    },
    {
      id: 3,
      user: 'Damas_Guild',
      time: '1h ago',
      message: 'Collective resonance detected. Sync with the guild treasury for your tribute.',
      type: 'Growth Catalyst',
      icon: Sprout,
      color: 'text-secondary',
      avatar: null
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-surface text-on-surface font-body selection:bg-primary selection:text-on-primary min-h-screen"
    >
      <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto space-y-8">
        {/* Hero Achievement Card */}
        <section className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-transparent blur-xl opacity-50 group-hover:opacity-75 transition duration-1000"></div>
          <div className="relative bg-surface-container-low border border-primary/20 p-8 overflow-hidden rounded-lg">
            {/* Calligraphic Background Watermark */}
            <div className="absolute top-0 right-0 opacity-5 select-none pointer-events-none translate-x-1/4 -translate-y-1/4">
              <span className="font-headline text-9xl text-on-surface uppercase">فراسة</span>
            </div>
            
            <div className="flex justify-between items-start mb-10">
              <div>
                <p className="font-tactical text-xs tracking-[0.3em] uppercase text-primary/60 mb-1">Session Protocol</p>
                <h2 className="font-headline text-3xl text-on-surface leading-none uppercase tracking-tight">Mastery Attained</h2>
              </div>
              <div className="bg-surface-container-highest px-3 py-1.5 border-l-2 border-primary">
                <span className="font-headline text-2xl text-primary font-bold tracking-tighter italic">{stats.rank}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-surface-container-lowest p-4 rounded">
                <p className="font-tactical text-[10px] uppercase text-outline mb-1">Precision Match</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline text-4xl text-on-surface font-light">
                    {latestSession ? Math.floor(latestSession.avgAccuracy) : 0}
                  </span>
                  <span className="font-headline text-lg text-primary">%</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded">
                <p className="font-tactical text-[10px] uppercase text-outline mb-1">Stability Rate</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline text-4xl text-on-surface font-light">
                    {latestSession ? (latestSession.shots.reduce((acc, s) => acc + s.stability, 0) / latestSession.shots.length).toFixed(2) : '0.00'}
                  </span>
                  <span className="font-headline text-lg text-tertiary">ms</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button className="w-full bg-primary hover:bg-primary-container text-on-primary font-tactical font-bold uppercase tracking-widest py-4 transition-all duration-300 flex items-center justify-center gap-3 rounded">
                <Share className="w-5 h-5" />
                Share to Caravan
              </button>
              <p className="text-center font-tactical text-[9px] uppercase tracking-widest text-outline">
                Transmitting data to the global legacy repository
              </p>
            </div>
          </div>
        </section>

        {/* Social Feed / Sakinah Gifts */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-lg tracking-widest uppercase text-on-surface-variant flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Caravan Resonance
            </h3>
            <span className="font-tactical text-[10px] text-outline px-2 py-1 bg-surface-container-high rounded">8 NEW GIFTS</span>
          </div>

          <div className="space-y-4">
            {gifts.map((gift) => (
              <div key={gift.id} className="flex gap-4 items-start p-4 bg-surface-container/50 border-l border-white/5 rounded-lg">
                <div className="shrink-0">
                  {gift.avatar ? (
                    <img 
                      src={gift.avatar} 
                      alt={gift.user} 
                      className="w-10 h-10 rounded-full grayscale opacity-70"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-surface-container-highest flex items-center justify-center rounded-full">
                      <Users className="w-6 h-6 text-outline" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-tactical text-sm font-bold text-on-surface">{gift.user}</span>
                    <span className="font-tactical text-[9px] text-outline">{gift.time}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant font-light leading-relaxed mb-3">
                    {gift.message}
                  </p>
                  <div className={`inline-flex items-center gap-2 ${gift.color}/10 px-3 py-1 rounded-full`}>
                    <gift.icon className={`w-3 h-3 ${gift.color} fill-current`} />
                    <span className={`font-tactical text-[10px] ${gift.color} uppercase font-bold tracking-tight`}>{gift.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Global Stats Overlay */}
        <section className="mt-12 p-6 bg-surface-container-lowest border border-outline-variant/20 rounded-lg">
          <div className="flex items-center gap-6">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent"></div>
            <span className="font-headline text-[10px] uppercase tracking-[0.4em] text-outline whitespace-nowrap">Legacy Data Feed</span>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent"></div>
          </div>
          <div className="grid grid-cols-3 mt-6 text-center">
            <div>
              <p className="font-tactical text-[9px] text-outline mb-1">GLOBAL REACH</p>
              <p className="font-headline text-lg text-on-surface">14.2k</p>
            </div>
            <div className="border-x border-outline-variant/10">
              <p className="font-tactical text-[9px] text-outline mb-1">COMMUNITY RANK</p>
              <p className="font-headline text-lg text-primary">#102</p>
            </div>
            <div>
              <p className="font-tactical text-[9px] text-outline mb-1">TOTAL SAKINAH</p>
              <p className="font-headline text-lg text-tertiary">{stats.meritPoints}</p>
            </div>
          </div>
        </section>
      </main>
    </motion.div>
  );
}
