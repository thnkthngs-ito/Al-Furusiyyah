import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Medal, 
  Award, 
  ArrowUp, 
  Shield, 
  Compass, 
  BookOpen, 
  LayoutGrid 
} from 'lucide-react';
import { SessionArchive } from '../types';

export default function Leaderboard() {
  const [archives] = useState<SessionArchive[]>(() => {
    const saved = localStorage.getItem('mamluk_training_archives');
    return saved ? JSON.parse(saved) : [];
  });

  const userPoints = useMemo(() => {
    return archives.reduce((acc, session) => {
      const sessionPoints = Math.floor(session.avgAccuracy * session.shots.length * 10);
      return acc + sessionPoints;
    }, 0);
  }, [archives]);

  const userRank = useMemo(() => {
    if (userPoints > 20000) return 1;
    if (userPoints > 15000) return 2;
    if (userPoints > 10000) return 3;
    if (userPoints > 5000) return 12;
    if (userPoints > 1000) return 45;
    return 142;
  }, [userPoints]);

  const topThree = [
    { 
      rank: '02', 
      name: 'Khalid Ibn Salih', 
      title: 'Agha • Citadel Elite', 
      points: '18,420 MP', 
      img: 'https://picsum.photos/seed/khalid/200/200' 
    },
    { 
      rank: '01', 
      name: 'Amir Al-Hakam', 
      title: 'Master Mamluk • Eternal Guard', 
      points: '24,950 MP', 
      featured: true,
      img: 'https://picsum.photos/seed/amir/200/200' 
    },
    { 
      rank: '03', 
      name: 'Zayd Al-Faris', 
      title: 'Agha • Iron Caravan', 
      points: '16,105 MP', 
      img: 'https://picsum.photos/seed/zayd/200/200' 
    },
  ];

  const list = [
    { rank: '04', name: 'Sultan Al-Rashid', caravan: 'Nile Vanguard', title: 'Agha', points: '14,200', img: 'https://picsum.photos/seed/sultan/100/100' },
    { rank: '05', name: 'Yasmine Al-Zahra', caravan: 'Rose Desert', title: 'Faris', points: '12,850', up: true, img: 'https://picsum.photos/seed/yasmine/100/100' },
    { rank: '06', name: 'Malik Ibn Harun', caravan: 'Steppe Marauders', title: 'Faris', points: '11,400', img: 'https://picsum.photos/seed/malik/100/100' },
    { rank: '07', name: 'Omar Al-Sayyid', caravan: 'Citadel Elite', title: 'Faris', points: '10,920', img: 'https://picsum.photos/seed/omar/100/100' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 px-4 max-w-5xl mx-auto pb-40"
    >
      {/* Hero / Title Section */}
      <div className="relative mb-12 py-10 px-6 overflow-hidden rounded-lg bg-surface-container-low border-l-2 border-primary/40">
        <div className="absolute top-0 right-0 opacity-5 pointer-events-none select-none">
          <span className="font-headline text-[120px] leading-none uppercase tracking-tighter">Leaderboard</span>
        </div>
        <h2 className="font-headline text-3xl md:text-5xl text-primary uppercase tracking-widest mb-2 font-bold">Global Caravan</h2>
        <p className="text-on-surface-variant font-tactical text-sm uppercase tracking-[0.3em]">Merit & Honor Registry</p>
        
        {/* Search Input - Tactical Style */}
        <div className="mt-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/60 w-5 h-5" />
            <input 
              type="text" 
              className="w-full bg-surface-container-lowest border border-outline-variant/20 rounded-lg py-3 pl-10 pr-4 text-xs font-tactical uppercase tracking-widest focus:outline-none focus:border-primary/50 transition-all placeholder:text-outline-variant/50" 
              placeholder="SEARCH CARAVANS OR ARCHERS..." 
            />
          </div>
          <Link to="/caravan/map" className="w-full md:w-auto px-6 py-3 bg-surface-container-high border border-primary/20 text-primary font-tactical text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2">
            <Compass className="w-4 h-4" />
            View Quest Map
          </Link>
        </div>
      </div>

      {/* Podium / Top 3 Bento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {topThree.map((item, idx) => (
          <div 
            key={item.rank}
            className={`${
              item.featured 
                ? 'order-1 md:order-2 bg-surface-container-high p-8 gold-leaf-border scale-105 z-10 shadow-[0_0_50px_rgba(242,202,80,0.05)]' 
                : idx === 0 
                  ? 'order-2 md:order-1 bg-surface-container-low p-6' 
                  : 'order-3 md:order-3 bg-surface-container-low p-6'
            } rounded-lg flex flex-col items-center justify-center border-t border-outline-variant/10 relative overflow-hidden`}
          >
            <div className="absolute top-4 left-4 text-outline-variant/30 font-headline text-4xl">{item.rank}</div>
            {item.featured && (
              <>
                <div className="absolute top-0 right-0 p-2">
                  <Award className="w-10 h-10 text-primary fill-primary" />
                </div>
                <div className="absolute -bottom-10 -right-10 opacity-5 pointer-events-none">
                  <Medal className="w-[200px] h-[200px]" />
                </div>
              </>
            )}
            <div className={`${item.featured ? 'w-28 h-28 mamluk-gradient shadow-[0_0_30px_rgba(242,202,80,0.2)]' : 'w-20 h-20 gold-leaf-border'} rounded-full p-1 mb-4`}>
              <img 
                src={item.img} 
                alt={item.name} 
                className={`w-full h-full rounded-full object-cover border-2 border-surface ${!item.featured ? 'grayscale opacity-80' : ''}`}
                referrerPolicy="no-referrer"
              />
            </div>
            <h3 className={`${item.featured ? 'text-primary text-glow font-bold text-2xl' : 'text-on-surface text-xl'} font-headline uppercase tracking-wider`}>
              {item.name}
            </h3>
            <span className={`text-tertiary font-tactical uppercase tracking-widest mb-3 ${item.featured ? 'text-xs tracking-[0.4em] mb-4' : 'text-[10px]'}`}>
              {item.title}
            </span>
            <div className={`${item.featured ? 'mamluk-gradient px-8 py-2' : 'bg-surface-container-high px-4 py-1'} rounded-lg border border-outline-variant/10`}>
              <span className={`${item.featured ? 'text-on-primary text-lg' : 'text-primary text-sm'} font-bold tracking-tighter`}>
                {item.points}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Leaderboard List */}
      <div className="bg-surface-container-low rounded-lg overflow-hidden border-t border-outline-variant/10">
        <div className="grid grid-cols-12 px-6 py-4 border-b border-outline-variant/5 bg-surface-container-lowest text-[10px] font-tactical uppercase tracking-[0.2em] text-outline-variant">
          <div className="col-span-1">Rank</div>
          <div className="col-span-6 md:col-span-7">Archer & Caravan</div>
          <div className="col-span-3 md:col-span-2 text-right">Title</div>
          <div className="col-span-2 text-right">Merit Points</div>
        </div>
        
        {list.map((item) => (
          <div key={item.rank} className={`grid grid-cols-12 px-6 py-5 items-center border-b border-outline-variant/5 transition-colors hover:bg-surface-container ${item.up ? 'bg-tertiary/5 border-l-2 border-tertiary shadow-[0_0_15px_rgba(88,231,170,0.15)]' : ''}`}>
            <div className={`col-span-1 font-headline text-lg flex items-center gap-1 ${item.up ? 'text-tertiary' : 'text-outline-variant/50'}`}>
              {item.rank} {item.up && <ArrowUp className="w-3 h-3" />}
            </div>
            <div className="col-span-6 md:col-span-7 flex items-center gap-4">
              <div className={`w-10 h-10 rounded bg-surface-container-high flex items-center justify-center overflow-hidden border ${item.up ? 'border-tertiary/20' : 'border-outline-variant/10'}`}>
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className={`w-full h-full object-cover ${!item.up ? 'opacity-60' : ''}`}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="text-on-surface font-bold text-sm tracking-wide uppercase">{item.name}</div>
                <div className="text-outline-variant font-tactical text-[10px] uppercase tracking-widest">{item.caravan}</div>
              </div>
            </div>
            <div className="col-span-3 md:col-span-2 text-right">
              <span className="text-on-surface-variant font-tactical text-[10px] uppercase bg-surface-container-high px-2 py-0.5 rounded">{item.title}</span>
            </div>
            <div className="col-span-2 text-right font-headline text-primary-container font-bold">{item.points}</div>
          </div>
        ))}
      </div>

      {/* User's Floating Status Bar (Docked at bottom above nav) */}
      <div className="fixed bottom-24 left-4 right-4 z-40 max-w-5xl mx-auto">
        <div className="bg-neutral-900/95 backdrop-blur-md border border-primary/30 rounded-xl p-4 shadow-2xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded bg-primary-container flex items-center justify-center overflow-hidden border border-primary/40">
                <img 
                  src="https://picsum.photos/seed/user/200/200" 
                  alt="You" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-2 -left-2 bg-primary text-on-primary text-[10px] font-bold px-1.5 py-0.5 rounded">{userRank}</div>
            </div>
            <div>
              <div className="text-primary font-headline text-sm uppercase tracking-widest">Master Archer Profile (You)</div>
              <div className="text-on-surface-variant font-tactical text-[10px] uppercase flex items-center gap-2">
                Current Rank: {userRank}{userRank === 1 ? 'st' : userRank === 2 ? 'nd' : userRank === 3 ? 'rd' : 'th'} <span className="text-tertiary">• Active Session</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-on-surface font-headline text-lg font-bold tracking-tighter">{userPoints.toLocaleString()} MP</div>
            <div className="text-outline-variant font-tactical text-[8px] uppercase tracking-widest">Keep training to rise</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
