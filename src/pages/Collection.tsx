import { motion } from 'motion/react';
import { 
  BookOpen, 
  Shield, 
  History, 
  Bookmark, 
  ArrowRight, 
  Star, 
  Download,
  Search
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Collection() {
  const categories = [
    { id: 'manuals', label: 'Manuals', active: true },
    { id: 'virtues', label: 'Virtues', active: false },
    { id: 'doas', label: 'Daily Doas', active: false },
  ];

  const recentItems = [
    { id: 1, title: 'Hadith of the Bow', type: 'Library', time: '2m ago', icon: BookOpen, color: 'text-primary' },
    { id: 2, title: 'Patience of the Scout', type: 'Virtues', time: '5h ago', icon: Shield, color: 'text-tertiary' },
    { id: 3, title: 'Thumb Release Manual', type: 'Manuals', time: '1d ago', icon: History, color: 'text-primary' },
    { id: 4, title: 'The Silk Road Caravan', type: 'Stories', time: '2d ago', icon: Star, color: 'text-secondary' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 px-4 md:px-8 max-w-7xl mx-auto space-y-8 pb-32"
    >
      {/* Hero / Section Title */}
      <div className="mb-10 relative">
        <div className="absolute -left-10 top-0 opacity-5 pointer-events-none select-none">
          <span className="font-headline text-8xl text-on-surface uppercase">Heritage</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 relative z-10">
          <div>
            <p className="text-primary font-tactical text-xs tracking-[0.3em] uppercase mb-2">Tactical Repository</p>
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface font-bold tracking-tight uppercase">My Collection</h2>
          </div>
          <div className="flex gap-2 bg-surface-container-lowest p-1 rounded-lg border border-outline-variant/10">
            {categories.map((cat) => (
              <button 
                key={cat.id}
                className={`px-4 py-1.5 font-tactical text-xs uppercase transition-all rounded-sm ${
                  cat.active ? 'bg-primary text-on-primary font-bold' : 'text-on-surface-variant font-medium hover:text-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Featured Manuscript Card (Bento Large) */}
        <div className="md:col-span-8 group relative overflow-hidden bg-surface-container-low border border-primary/20 rounded-lg p-1">
          <div className="relative h-full min-h-[400px] flex flex-col justify-end p-8 bg-surface-dim">
            <div className="absolute inset-0 opacity-40 mix-blend-overlay">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA3xQuDI46st1uwDE0nUarTZqdpZlNtKIDvwWMEAfn67eg8eMo-fzaF6x5n72jBlnWj_bb0b03AHWBXe8VMl_IF9U7VKMyzZzVKIORm__cluY6vCpC_UwpnRexlLSa6DtLFff79eXAneUym6wyIv-hrH6YpHkq3bn7nUnk8HnhNqZMvlqpHiXAlUzbBAZoypBEfnoA1GYue9AfXTcjXhLNy6O38odWGaei_S7ygIWUFawz3aev9w4Af5E63DB0ZC59kAWLnrc3ddo"
                alt="Manuscript"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-primary/20 backdrop-blur-md p-2 rounded-full border border-primary/40 text-primary">
                <Bookmark className="w-5 h-5 fill-primary" />
              </div>
            </div>
            <div className="relative z-10">
              <span className="bg-primary text-on-primary font-tactical text-[10px] font-black px-2 py-0.5 mb-4 inline-block uppercase tracking-tighter">Primary Manual</span>
              <h3 className="font-headline text-3xl text-primary mb-2 max-w-lg leading-tight uppercase">Kitab al-Furusiyya wa al-Manasib al-Harbiyya</h3>
              <p className="text-on-surface-variant font-body text-sm max-w-md line-clamp-2 mb-6">The definitive 14th-century manual on horsemanship, archery, and tactical military maneuvers.</p>
              <div className="flex items-center gap-6">
                <Link to="/library/study" className="flex items-center gap-2 text-primary font-tactical text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all">
                  Open Archive <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-outline text-[10px] font-tactical uppercase">Updated 2 Cycles Ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sahabah Story (Bento Side) */}
        <div className="md:col-span-4 group relative overflow-hidden bg-surface-container-high border border-outline-variant/15 rounded-lg flex flex-col">
          <div className="h-48 overflow-hidden relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvnsLZ31dwgAPHDp8iEuDo-5Mb3HiHRsBRjw4obOa855n7IRTBLMjhYEKma-hEI6f8hWJ836ysjYzKn3gxUVOuIqnbcJr4blUh3aRORPvzpjun8pDtKptrde9jD8VSMJiZwCwFc2c0ogNBbY96fICXSMjLvL63Yd0M5ZZzDsyyxg3GFeqFHXbfaEQwIiIM3ZsC07vzx2MXIkmqsTJ-zAZsRMpcg9Bc7wQqe1EvuXWD0gokGSN89QFQJXKII3P9SlSNZstvQmHxM6A"
              alt="Cavalry"
              className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-high to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="bg-surface-container-lowest/80 backdrop-blur-sm text-tertiary text-[10px] font-tactical font-bold px-2 py-1 rounded border border-tertiary/20 uppercase tracking-widest">Virtues Hub</span>
            </div>
          </div>
          <div className="p-6 flex flex-col flex-grow justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-headline text-xl text-on-surface tracking-tight leading-tight uppercase">The Archery of Sa’d ibn Abi Waqqas</h4>
                <Star className="w-5 h-5 text-primary fill-primary" />
              </div>
              <p className="text-on-surface-variant font-body text-xs leading-relaxed mb-4">Reflections on the mastery and unwavering focus of the first to strike in the name of the mission.</p>
            </div>
            <div className="pt-4 border-t border-outline-variant/10">
              <div className="flex justify-between items-center text-[10px] font-tactical text-outline uppercase">
                <span>Story of Sahabah</span>
                <span>4 min read</span>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Doa Card (Bento Small) */}
        <div className="md:col-span-4 bg-surface-container-low border border-outline-variant/15 rounded-lg p-6 relative group overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 rotate-12 group-hover:rotate-0 transition-all duration-500">
            <BookOpen className="w-24 h-24 text-primary" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-primary-container mb-4">
              <History className="w-4 h-4" />
              <span className="font-tactical text-[10px] uppercase font-bold tracking-widest">Daily Invocation</span>
            </div>
            <h4 className="font-headline text-lg text-on-surface mb-3 uppercase tracking-tighter">Doa for Precision & Calm</h4>
            <p className="font-body italic text-on-surface-variant text-sm mb-6 leading-relaxed">"O Allah, direct my shot and strengthen my heart..."</p>
            <div className="flex justify-between items-center">
              <Bookmark className="w-5 h-5 text-primary cursor-pointer fill-primary" />
              <button className="bg-surface-container-highest text-on-surface text-[10px] font-tactical font-bold px-3 py-1 uppercase border border-outline-variant/20 hover:border-primary/40 transition-colors">Recite</button>
            </div>
          </div>
        </div>

        {/* Another Manuscript (Bento Medium) */}
        <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 bg-surface-container-low border border-outline-variant/15 rounded-lg overflow-hidden group">
          <div className="h-full min-h-[200px] relative overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDodkNx5rz0CG5RWLab6GhQZgMIN6MayyNP7FE0Rcch7PX5XF1EeRVAM6Js90sZwTWQtpjprGmet3bp9gYMeRsdnSp3vLa-shNQR04ZW_ti1HzWuz197p6FfwSZDeaLBJqDbdC7lPVADoYtSYvMOXwSfPGobFkLGvU_CNnz4QAl5Nm88YBJlwQK-bUHFqaNIr_BWb5rA8twI7mcE4KUquwxpTP5f0SlopgonujfSceBKfu6NHLg3rQne_-slQov-6H4W1G_ATs284"
              alt="Scroll"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-all duration-500" />
          </div>
          <div className="p-8 flex flex-col justify-center bg-surface-container-high/50">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-secondary-container/20 text-secondary-container text-[10px] font-tactical font-black px-2 py-1 rounded-sm uppercase">Tactical Kit</span>
              <Bookmark className="w-4 h-4 text-primary fill-primary" />
            </div>
            <h4 className="font-headline text-2xl text-on-surface mb-3 tracking-tight uppercase">Mamluk Archery Mechanics</h4>
            <p className="text-on-surface-variant font-body text-xs leading-relaxed mb-6">The 12 stances of the draw. Annotated diagrams for compound bow tension management and anchor points.</p>
            <div className="flex items-center gap-4">
              <span className="font-tactical text-[10px] text-outline uppercase tracking-widest">18 Pages Saved</span>
              <div className="h-[1px] flex-grow bg-outline-variant/20" />
              <Download className="w-4 h-4 text-on-surface-variant cursor-pointer hover:text-primary" />
            </div>
          </div>
        </div>

        {/* List View Items (Standardized Grid) */}
        <div className="md:col-span-12 mt-8 mb-4">
          <h3 className="font-headline text-lg text-primary uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-primary" /> Recently Added
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentItems.map((item) => (
              <Link 
                key={item.id} 
                to={item.title === 'Hadith of the Bow' ? '/library/wisdom' : '#'}
                className="bg-surface-container-lowest border border-outline-variant/10 p-4 flex gap-4 items-center group hover:border-primary/30 transition-all"
              >
                <div className={`w-12 h-12 bg-surface-container-high flex items-center justify-center ${item.color}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div className="flex-grow min-w-0">
                  <h5 className="font-headline text-xs text-on-surface truncate uppercase tracking-tighter">{item.title}</h5>
                  <p className="text-[10px] text-outline font-tactical uppercase">{item.type} • {item.time}</p>
                </div>
                <Bookmark className="w-4 h-4 text-primary fill-primary" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
