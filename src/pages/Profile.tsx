import { motion } from 'motion/react';
import { Shield, Target, Activity, Zap, Trophy, Settings, Edit3, Share2, Award, Star, History, ArrowUpRight, TrendingUp, Heart } from 'lucide-react';

const virtues = [
  { name: 'Sabr', value: 85, label: 'Patience', color: 'bg-primary', icon: Heart },
  { name: 'Ikhlas', value: 92, label: 'Sincerity', color: 'bg-tertiary', icon: Shield },
  { name: 'Shuja\'a', value: 78, label: 'Courage', color: 'bg-error', icon: Zap },
  { name: 'Adl', value: 88, label: 'Justice', color: 'bg-primary-container', icon: Target },
];

const achievements = [
  { id: 1, title: 'First Blood', date: 'Mar 12', icon: Award, color: 'text-primary' },
  { id: 2, title: 'Master of Sakinah', date: 'Mar 20', icon: Star, color: 'text-tertiary' },
  { id: 3, title: 'Maidan Veteran', date: 'Apr 01', icon: Trophy, color: 'text-primary' },
];

export default function Profile() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-32 px-6 bg-surface-dim"
    >
      <div className="max-w-7xl mx-auto">
        {/* Profile Header */}
        <div className="relative mb-16">
          <div className="h-48 md:h-64 w-full rounded-2xl overflow-hidden relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMRGjdQ0QOfxh32FYZ8GaxZaXeR7vuFb2hyD5ea1-zTf3qRjm3SD8SHM-aL0XUsj53F3_DAaTvAaJiRj70xatK_-B36mkXyJ16zZ4cBcWmy_cODtOtEGsQLfy59ToeCROdSaSvHKqru_eNG0tB7r6CXZ7h92RfYSP_ssI8pLMQixIl7nKAj1FokzUqGEm1RH09tEfxnIKbL3ZI8ICQTCXB1C9A4XOemk1j0Z3BXQ8h6AAJbvAgpTldefHaNKw_hKerVmHgatNMmrE"
              className="w-full h-full object-cover grayscale opacity-40"
              alt="Profile Cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dim to-transparent"></div>
          </div>

          <div className="absolute -bottom-12 left-8 flex flex-col md:flex-row md:items-end gap-6 w-full px-4 md:px-0">
            <div className="relative group">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-surface-dim bg-surface-container-low p-1 overflow-hidden shadow-2xl">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLi89MCXy0DyfzgPGBqWWRS7A92xHKiHq6KEgqWg0K0dkl6qhcDApHCM9Gs527voGjn3D-52CTLEQdqIMIA-M5TMuG2PwKsn31iL7Qkg2PzH0aQow4XXZuYuDBzuCwXq1wjgk-bA9ANK4Yb-H3QehTinwAOUmt3cJvzvZlpO1GYAZQt_QPp8InhXLO-w_Q3HXBLAcH8ZFO1gPjfhDZr4FxHcHHc3BjJtUEMvMBCSpen5nYPCaGJz_LIMvw0ONjdUUUr0ZaHy_teJc"
                  className="w-full h-full object-cover rounded-full"
                  alt="Archer Khalid"
                  referrerPolicy="no-referrer"
                />
              </div>
              <button className="absolute bottom-2 right-2 p-2 bg-primary text-on-primary rounded-full shadow-lg hover:scale-110 transition-transform">
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-grow pb-2">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl md:text-4xl font-headline text-on-surface">Archer <span className="text-primary italic">Khalid</span></h1>
                <div className="px-2 py-0.5 bg-primary/10 rounded border border-primary/20 text-[10px] font-bold text-primary uppercase tracking-widest">
                  Rank: Faris
                </div>
              </div>
              <p className="text-on-surface-variant font-body text-sm md:text-base mb-4">"The arrow finds its mark only when the heart is still."</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest">
                  <Shield className="w-4 h-4" />
                  Golden Horde Unit
                </div>
                <div className="h-4 w-[1px] bg-primary/20"></div>
                <div className="flex items-center gap-2 text-on-surface-variant text-xs font-bold uppercase tracking-widest">
                  Joined Mar 2026
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pb-2 md:ml-auto md:mr-12">
              <button className="p-3 bg-surface-container-low border border-primary/10 rounded-lg hover:bg-surface-container-high transition-colors">
                <Share2 className="w-5 h-5 text-primary" />
              </button>
              <button className="p-3 bg-surface-container-low border border-primary/10 rounded-lg hover:bg-surface-container-high transition-colors">
                <Settings className="w-5 h-5 text-primary" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8">
          {/* Left Column: Virtues & Stats */}
          <div className="lg:col-span-8 space-y-12">
            {/* The Four Virtues */}
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-primary/10 pb-4">
                <h3 className="font-headline text-2xl text-on-surface">The Four <span className="text-primary italic">Virtues</span></h3>
                <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Overall Alignment: 86%</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {virtues.map((v) => (
                  <div key={v.name} className="bg-surface-container-low p-6 rounded-xl border border-primary/5 hover:border-primary/20 transition-all group">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${v.color}/10`}>
                          <v.icon className={`w-5 h-5 ${v.color.replace('bg-', 'text-')}`} />
                        </div>
                        <div>
                          <h4 className="text-lg font-headline text-on-surface">{v.name}</h4>
                          <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{v.label}</p>
                        </div>
                      </div>
                      <div className="text-2xl font-headline text-primary">{v.value}%</div>
                    </div>
                    <div className="h-2 w-full bg-surface-bright rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${v.value}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full ${v.color} shadow-[0_0_10px_rgba(242,202,80,0.3)]`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tactical Metrics */}
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-primary/10 pb-4">
                <h3 className="font-headline text-2xl text-on-surface">Tactical <span className="text-primary italic">Metrics</span></h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Avg Accuracy', value: '94.2%', icon: Target, trend: '+2.4%', color: 'text-primary' },
                  { label: 'Sakinah Sync', value: '88%', icon: Activity, trend: '+5.1%', color: 'text-tertiary' },
                  { label: 'Draw Power', value: '42lb', icon: Zap, trend: 'Stable', color: 'text-primary' },
                  { label: 'Maidan Rank', value: '#42', icon: Trophy, trend: 'Top 5%', color: 'text-primary' },
                ].map((stat) => (
                  <div key={stat.label} className="glass-panel p-6 rounded-xl border-primary/5 hover:border-primary/20 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                      <div className="flex items-center text-tertiary text-[10px] font-bold">
                        <ArrowUpRight className="w-3 h-3" />
                        <span>{stat.trend}</span>
                      </div>
                    </div>
                    <div className="text-2xl font-headline text-on-surface mb-1">{stat.value}</div>
                    <div className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Session History */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-primary/10 pb-4">
                <h3 className="font-headline text-2xl text-on-surface">Session <span className="text-primary italic">History</span></h3>
                <button className="text-primary/60 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2">
                  <History className="w-4 h-4" />
                  Full History
                </button>
              </div>
              <div className="space-y-4">
                {[
                  { title: 'Morning Maidan Drill', date: 'Today, 08:30', score: '96.2%', duration: '45m', type: 'Tactical' },
                  { title: 'Sakinah Meditation', date: 'Yesterday, 21:00', score: '98.0%', duration: '20m', type: 'Internal' },
                  { title: 'Unit Skirmish', date: 'Apr 01, 15:45', score: '92.5%', duration: '1h 20m', type: 'Combat' },
                ].map((session, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-surface-container-low rounded-lg border border-primary/5 hover:border-primary/10 transition-colors group cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-surface-bright flex items-center justify-center text-primary">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{session.title}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{session.date}</span>
                        <span className="text-[10px] text-primary/60 uppercase font-bold tracking-widest">• {session.type}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-headline text-primary">{session.score}</div>
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{session.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Achievements & Ranks */}
          <div className="lg:col-span-4 space-y-12">
            {/* Current Rank Card */}
            <div className="mamluk-gradient p-8 rounded-xl text-on-primary shadow-2xl shadow-primary/20 relative overflow-hidden group">
              <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <Shield className="w-48 h-48" />
              </div>
              <div className="relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">Current Rank</span>
                <h3 className="text-4xl font-headline mt-2 mb-6">Faris</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-end text-xs font-bold uppercase tracking-widest">
                    <span>Progress to Knight</span>
                    <span>68%</span>
                  </div>
                  <div className="h-1.5 w-full bg-on-primary/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '68%' }}
                      className="h-full bg-on-primary"
                    />
                  </div>
                  <p className="text-[10px] opacity-70 leading-relaxed">
                    Complete 5 more Elite Maidan sessions with {'>'}95% accuracy to unlock the next rank.
                  </p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="space-y-6">
              <h3 className="font-headline text-2xl text-on-surface flex items-center gap-3">
                <Award className="w-6 h-6 text-primary" />
                Honors & <span className="text-primary italic">Awards</span>
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {achievements.map((ach) => (
                  <div key={ach.id} className="bg-surface-container-low p-4 rounded-xl border border-primary/5 flex items-center gap-4 group hover:border-primary/20 transition-all cursor-pointer">
                    <div className={`w-12 h-12 rounded-lg bg-surface-bright flex items-center justify-center ${ach.color}`}>
                      <ach.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{ach.title}</h4>
                      <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Unlocked {ach.date}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-primary/20 ml-auto group-hover:text-primary transition-colors" />
                  </div>
                ))}
              </div>
              <button className="w-full py-3 border border-primary/10 rounded-lg text-xs font-bold text-primary uppercase tracking-widest hover:bg-primary/5 transition-colors">
                View All Achievements
              </button>
            </div>

            {/* Equipment */}
            <div className="space-y-6">
              <h3 className="font-headline text-2xl text-on-surface flex items-center gap-3">
                <Zap className="w-6 h-6 text-primary" />
                The <span className="text-primary italic">Armory</span>
              </h3>
              <div className="bg-surface-container-low p-6 rounded-xl border border-primary/5 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-surface-bright border border-primary/10 p-2">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNM_h8XgAKjCyOgj6SY1HUTPxyHLpV7b0cyOWf9DpMw8xNpRUn5SUW0mNdU9JM-AX54G1kAJMR_IptfTJUTaARmHad7XjPjIVL-x3MpbOrg7nY-ht_OhesQxUhv25zwUaBS2J6fdqtoDqai5tVdS73Fi42mkU6BrqKYCrgI1jYGZ1UQemAtIPvTsj5NOlCYyyA4Q-p28mjIMKmlIMIhFmz1XptobR8bgrfisTtgfs0C9XM_KC7uBSNqALoB3OtbSE0r7tbWastq9w"
                      className="w-full h-full object-contain grayscale"
                      alt="Composite Bow"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Mamluk Composite</h4>
                    <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Primary Weapon</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-surface-bright border border-primary/10 p-2">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOpdpsHQnFu0ye3TC2w4FVjuRsSushh1X6t1IB85GTqhzCjKzqKwAqNJfyV9xrMiZj27Ztl0wlRFl0L-A_GOidtrKkeunkQcWQpfg_37ZRqd2Ey53Zoqgu5xn-peZW8F8NTQMtLR__irPnUxBAIU5U1lHAJpI4eJ2GmZ-15Ir6mCjabuaXNO91asOIyy0S_pyTJFL9XllXq7D4FvPFH5a94-4iKu8k8CmaVkIkcElAOuSrnAp_TGVlEqvsjx2vE9LZ11KN8vAW73I"
                      className="w-full h-full object-contain grayscale"
                      alt="Thumb Ring"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Jade Thumb Ring</h4>
                    <p className="text-[10px] text-tertiary font-bold uppercase tracking-widest">Elite Accessory</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
