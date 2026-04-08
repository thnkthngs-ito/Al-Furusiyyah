import { motion } from 'motion/react';
import { Users, MessageSquare, Trophy, MapPin, Globe, ArrowRight, Shield, Swords, Zap, Heart } from 'lucide-react';

const units = [
  {
    id: 1,
    name: "Golden Horde",
    rank: "Elite",
    members: 124,
    activity: "High",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCC6nFmslwDAQn79qap4Uk9NfGmKYxcCV2G-IKiLnrgDEhzmqDIRN2fuJhxlDFyb3ya4K2hOCKTkXLxCZBwoicHN1pmamzDr57eM8BlkBpXCHbkmgnxrUQaZ5Ft4WbxSt4K8KjiSwXqNkAH-nSsZ5mZek544FsTRRommQAmxyEVOFmx3sNIbdJrkv-mTk3D4_a28kMNLSztQKpz1srFFmCjCgswEkUPp0FS9p7CicttxCgSCu5pDTpE3iDyhZmLBuv-1LFj1l_1IHY",
    motto: "The Wind is Our Ally"
  },
  {
    id: 2,
    name: "Desert Falcons",
    rank: "Veteran",
    members: 86,
    activity: "Medium",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOpdpsHQnFu0ye3TC2w4FVjuRsSushh1X6t1IB85GTqhzCjKzqKwAqNJfyV9xrMiZj27Ztl0wlRFl0L-A_GOidtrKkeunkQcWQpfg_37ZRqd2Ey53Zoqgu5xn-peZW8F8NTQMtLR__irPnUxBAIU5U1lHAJpI4eJ2GmZ-15Ir6mCjabuaXNO91asOIyy0S_pyTJFL9XllXq7D4FvPFH5a94-4iKu8k8CmaVkIkcElAOuSrnAp_TGVlEqvsjx2vE9LZ11KN8vAW73I",
    motto: "Precision in the Storm"
  },
  {
    id: 3,
    name: "Iron Shield",
    rank: "Guard",
    members: 210,
    activity: "High",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNM_h8XgAKjCyOgj6SY1HUTPxyHLpV7b0cyOWf9DpMw8xNpRUn5SUW0mNdU9JM-AX54G1kAJMR_IptfTJUTaARmHad7XjPjIVL-x3MpbOrg7nY-ht_OhesQxUhv25zwUaBS2J6fdqtoDqai5tVdS73Fi42mkU6BrqKYCrgI1jYGZ1UQemAtIPvTsj5NOlCYyyA4Q-p28mjIMKmlIMIhFmz1XptobR8bgrfisTtgfs0C9XM_KC7uBSNqALoB3OtbSE0r7tbWastq9w",
    motto: "Unyielding Discipline"
  }
];

export default function Caravan() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-32 px-6 bg-surface-dim"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-primary" />
              <span className="font-tactical text-primary text-xs tracking-[0.3em] font-bold uppercase">The Caravan</span>
            </div>
            <h1 className="text-5xl font-headline text-on-surface tracking-tight">Global <span className="text-primary italic">Brotherhood</span></h1>
            <p className="text-on-surface-variant font-body text-lg max-w-xl leading-relaxed">
              Connect with fellow archers across the globe. Join a unit, share your progress, and compete in the Great Maidan.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="px-6 py-3 bg-surface-container-low border border-primary/10 rounded-lg font-bold text-primary text-xs uppercase tracking-widest hover:bg-surface-container-high transition-colors flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Global Map
            </button>
            <button className="mamluk-gradient text-on-primary px-8 py-3 rounded-lg font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2">
              <Zap className="w-4 h-4 fill-current" />
              Join a Unit
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { label: 'Active Archers', value: '12,402', icon: Users, color: 'text-primary' },
            { label: 'Total Arrows', value: '1.2M', icon: Swords, color: 'text-tertiary' },
            { label: 'Units Formed', value: '428', icon: Shield, color: 'text-error' },
            { label: 'Maidans Active', value: '15', icon: Trophy, color: 'text-primary' },
          ].map((stat) => (
            <div key={stat.label} className="glass-panel p-6 rounded-xl border-primary/5 hover:border-primary/20 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-3xl font-headline text-on-surface mb-1">{stat.value}</div>
              <div className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Units */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between border-b border-primary/10 pb-4">
              <h3 className="font-headline text-2xl text-on-surface">Elite <span className="text-primary italic">Units</span></h3>
              <button className="text-primary/60 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">View All Units</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {units.map((unit) => (
                <motion.div
                  key={unit.id}
                  whileHover={{ y: -4 }}
                  className="bg-surface-container-low rounded-xl overflow-hidden border border-primary/5 hover:border-primary/20 transition-all group cursor-pointer"
                >
                  <div className="h-32 relative overflow-hidden">
                    <img 
                      src={unit.image} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      alt={unit.name}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
                    <div className="absolute top-4 right-4 px-2 py-1 bg-primary/20 backdrop-blur-md rounded border border-primary/30 text-[10px] font-bold text-primary uppercase tracking-widest">
                      {unit.rank}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-xl font-headline text-on-surface mb-1">{unit.name}</h4>
                        <p className="text-xs text-on-surface-variant italic">"{unit.motto}"</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] text-on-surface-variant uppercase font-bold">Members</span>
                        <span className="text-sm font-bold text-on-surface">{unit.members}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-primary/5">
                      <div className="flex -space-x-2">
                        {[1, 2, 3, 4].map((i) => (
                          <div key={i} className="w-8 h-8 rounded-full border-2 border-surface-container-low bg-surface-bright overflow-hidden">
                            <img 
                              src={`https://picsum.photos/seed/${unit.name}${i}/100/100`} 
                              className="w-full h-full object-cover"
                              alt="Member"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        ))}
                        <div className="w-8 h-8 rounded-full border-2 border-surface-container-low bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                          +120
                        </div>
                      </div>
                      <button className="text-primary text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all flex items-center gap-2">
                        View Unit <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Recent Activity Feed */}
            <div className="space-y-6 pt-8">
              <div className="flex items-center justify-between border-b border-primary/10 pb-4">
                <h3 className="font-headline text-2xl text-on-surface">Recent <span className="text-primary italic">Activity</span></h3>
              </div>
              <div className="space-y-4">
                {[
                  { user: 'Archer Khalid', action: 'attained Rank of Faris', time: '2m ago', icon: Zap, color: 'text-primary' },
                  { user: 'Unit Golden Horde', action: 'conquered the Cairo Maidan', time: '15m ago', icon: Trophy, color: 'text-tertiary' },
                  { user: 'Archer Sara', action: 'shared a new training scroll', time: '1h ago', icon: MessageSquare, color: 'text-primary' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-surface-container-low rounded-lg border border-primary/5 hover:border-primary/10 transition-colors">
                    <div className={`w-10 h-10 rounded-full bg-surface-bright flex items-center justify-center ${item.color}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-sm text-on-surface">
                        <span className="font-bold text-primary">{item.user}</span> {item.action}
                      </p>
                      <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{item.time}</p>
                    </div>
                    <button className="text-on-surface-variant hover:text-primary transition-colors">
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Leaderboard & Events */}
          <div className="lg:col-span-4 space-y-12">
            {/* Leaderboard */}
            <div className="glass-panel p-8 rounded-xl border-primary/10">
              <h3 className="font-headline text-2xl text-on-surface mb-6 flex items-center gap-3">
                <Trophy className="w-6 h-6 text-primary" />
                Maidan <span className="text-primary italic">Elite</span>
              </h3>
              <div className="space-y-6">
                {[
                  { rank: 1, name: 'Khalid al-Walid', score: '98.4%', avatar: 'https://picsum.photos/seed/khalid/100/100' },
                  { rank: 2, name: 'Sara al-Faris', score: '97.2%', avatar: 'https://picsum.photos/seed/sara/100/100' },
                  { rank: 3, name: 'Omar al-Rami', score: '96.8%', avatar: 'https://picsum.photos/seed/omar/100/100' },
                  { rank: 4, name: 'Layla al-Bahr', score: '95.5%', avatar: 'https://picsum.photos/seed/layla/100/100' },
                ].map((user) => (
                  <div key={user.rank} className="flex items-center gap-4 group cursor-pointer">
                    <div className="text-xl font-headline text-primary/40 w-6">{user.rank}</div>
                    <div className="w-10 h-10 rounded-full border border-primary/20 overflow-hidden group-hover:border-primary transition-colors">
                      <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-grow">
                      <div className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{user.name}</div>
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Accuracy</div>
                    </div>
                    <div className="text-lg font-headline text-primary">{user.score}</div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 border border-primary/10 rounded-lg text-xs font-bold text-primary uppercase tracking-widest hover:bg-primary/5 transition-colors">
                View Full Leaderboard
              </button>
            </div>

            {/* Upcoming Events */}
            <div className="space-y-6">
              <h3 className="font-headline text-2xl text-on-surface flex items-center gap-3">
                <MapPin className="w-6 h-6 text-primary" />
                Upcoming <span className="text-primary italic">Events</span>
              </h3>
              <div className="space-y-4">
                {[
                  { title: 'The Great Cairo Maidan', date: 'April 15', type: 'Tournament', location: 'Virtual / Cairo' },
                  { title: 'Mamluk Heritage Week', date: 'May 02', type: 'Festival', location: 'Global' },
                ].map((event, i) => (
                  <div key={i} className="bg-surface-container-low p-6 rounded-xl border border-primary/5 hover:border-primary/20 transition-all group cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                      <div className="px-2 py-1 bg-primary/10 rounded text-[10px] font-bold text-primary uppercase tracking-widest">{event.type}</div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-on-surface">{event.date}</div>
                        <div className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">{event.location}</div>
                      </div>
                    </div>
                    <h4 className="text-xl font-headline text-on-surface group-hover:text-primary transition-colors">{event.title}</h4>
                    <button className="mt-4 text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                      Register Now <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
