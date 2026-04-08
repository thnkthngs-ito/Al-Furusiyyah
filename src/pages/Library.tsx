import { motion } from 'motion/react';
import { Book, Search, Filter, Bookmark, Play, ArrowRight, Shield, Swords, Map } from 'lucide-react';

const manuals = [
  {
    id: 1,
    title: "Kitāb al-Furūsiyya",
    author: "Al-Aqsara'i",
    period: "14th Century",
    category: "Tactical Manual",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCC6nFmslwDAQn79qap4Uk9NfGmKYxcCV2G-IKiLnrgDEhzmqDIRN2fuJhxlDFyb3ya4K2hOCKTkXLxCZBwoicHN1pmamzDr57eM8BlkBpXCHbkmgnxrUQaZ5Ft4WbxSt4K8KjiSwXqNkAH-nSsZ5mZek544FsTRRommQAmxyEVOFmx3sNIbdJrkv-mTk3D4_a28kMNLSztQKpz1srFFmCjCgswEkUPp0FS9p7CicttxCgSCu5pDTpE3iDyhZmLBuv-1LFj1l_1IHY",
    readTime: "45 min",
    difficulty: "Advanced"
  },
  {
    id: 2,
    title: "The Archer's Guide",
    author: "Taybugha al-Ashrafi",
    period: "1368 AD",
    category: "Technical",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOpdpsHQnFu0ye3TC2w4FVjuRsSushh1X6t1IB85GTqhzCjKzqKwAqNJfyV9xrMiZj27Ztl0wlRFl0L-A_GOidtrKkeunkQcWQpfg_37ZRqd2Ey53Zoqgu5xn-peZW8F8NTQMtLR__irPnUxBAIU5U1lHAJpI4eJ2GmZ-15Ir6mCjabuaXNO91asOIyy0S_pyTJFL9XllXq7D4FvPFH5a94-4iKu8k8CmaVkIkcElAOuSrnAp_TGVlEqvsjx2vE9LZ11KN8vAW73I",
    readTime: "30 min",
    difficulty: "Intermediate"
  },
  {
    id: 3,
    title: "Saracen Archery",
    author: "Unknown Master",
    period: "12th Century",
    category: "Philosophy",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNM_h8XgAKjCyOgj6SY1HUTPxyHLpV7b0cyOWf9DpMw8xNpRUn5SUW0mNdU9JM-AX54G1kAJMR_IptfTJUTaARmHad7XjPjIVL-x3MpbOrg7nY-ht_OhesQxUhv25zwUaBS2J6fdqtoDqai5tVdS73Fi42mkU6BrqKYCrgI1jYGZ1UQemAtIPvTsj5NOlCYyyA4Q-p28mjIMKmlIMIhFmz1XptobR8bgrfisTtgfs0C9XM_KC7uBSNqALoB3OtbSE0r7tbWastq9w",
    readTime: "20 min",
    difficulty: "Beginner"
  }
];

export default function Library() {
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
              <Book className="w-6 h-6 text-primary" />
              <span className="font-tactical text-primary text-xs tracking-[0.3em] font-bold uppercase">The Archive</span>
            </div>
            <h1 className="text-5xl font-headline text-on-surface tracking-tight">Mamluk <span className="text-primary italic">Manuals</span></h1>
            <p className="text-on-surface-variant font-body text-lg max-w-xl leading-relaxed">
              Explore the sacred geometry and tactical wisdom of the 12th-century masters. Every scroll is a step toward the Path.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search the scrolls..."
                className="bg-surface-container-low border border-primary/10 rounded-lg pl-12 pr-6 py-3 w-full md:w-80 focus:outline-none focus:border-primary/40 transition-all font-body text-sm"
              />
            </div>
            <button className="p-3 bg-surface-container-low border border-primary/10 rounded-lg hover:bg-surface-container-high transition-colors">
              <Filter className="w-5 h-5 text-primary" />
            </button>
          </div>
        </div>

        {/* Featured Section */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden aspect-[21/9] group cursor-pointer">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMRGjdQ0QOfxh32FYZ8GaxZaXeR7vuFb2hyD5ea1-zTf3qRjm3SD8SHM-aL0XUsj53F3_DAaTvAaJiRj70xatK_-B36mkXyJ16zZ4cBcWmy_cODtOtEGsQLfy59ToeCROdSaSvHKqru_eNG0tB7r6CXZ7h92RfYSP_ssI8pLMQixIl7nKAj1FokzUqGEm1RH09tEfxnIKbL3ZI8ICQTCXB1C9A4XOemk1j0Z3BXQ8h6AAJbvAgpTldefHaNKw_hKerVmHgatNMmrE"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              alt="Featured Scroll"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest rounded">Featured Manual</span>
                <h2 className="text-4xl md:text-5xl font-headline text-on-surface">The Geometry of the <span className="text-primary italic">Perfect Draw</span></h2>
                <p className="text-on-surface-variant max-w-lg text-sm md:text-base">An interactive breakdown of Al-Aqsara'i's principles on skeletal alignment and breath control.</p>
              </div>
              <button className="mamluk-gradient text-on-primary font-bold py-4 px-8 rounded-lg flex items-center gap-3 hover:scale-105 transition-transform">
                <Play className="w-5 h-5 fill-current" />
                START MASTERCLASS
              </button>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { title: 'The Bow', icon: Shield, count: 12, color: 'text-primary' },
            { title: 'The Maidan', icon: Map, count: 8, color: 'text-tertiary' },
            { title: 'The Duel', icon: Swords, count: 15, color: 'text-error' },
          ].map((cat) => (
            <div key={cat.title} className="glass-panel p-8 rounded-xl border-primary/5 hover:border-primary/20 transition-all group cursor-pointer">
              <div className="flex justify-between items-start mb-6">
                <cat.icon className={`w-10 h-10 ${cat.color}`} />
                <span className="text-3xl font-headline text-primary/20 group-hover:text-primary/40 transition-colors">{cat.count}</span>
              </div>
              <h3 className="text-2xl font-headline text-on-surface mb-2">{cat.title}</h3>
              <p className="text-on-surface-variant text-sm mb-4">Deep dives into technical specifications and historical context.</p>
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* Manuals List */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-primary/10 pb-4">
            <h3 className="font-headline text-2xl text-on-surface">Recent <span className="text-primary italic">Scrolls</span></h3>
            <button className="text-primary/60 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors">View All Archive</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {manuals.map((manual) => (
              <motion.div
                key={manual.id}
                whileHover={{ y: -8 }}
                className="bg-surface-container-low rounded-xl overflow-hidden border border-primary/5 hover:border-primary/20 transition-all group"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={manual.image} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    alt={manual.title}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Bookmark className="w-4 h-4 text-primary" />
                  </div>
                  <div className="absolute bottom-4 left-4 px-2 py-1 bg-primary/20 backdrop-blur-md rounded border border-primary/30 text-[10px] font-bold text-primary uppercase tracking-widest">
                    {manual.category}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h4 className="text-xl font-headline text-on-surface mb-1">{manual.title}</h4>
                    <p className="text-xs text-on-surface-variant font-medium uppercase tracking-widest">{manual.author} • {manual.period}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-primary/5">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-on-surface-variant uppercase font-bold">Time</span>
                        <span className="text-xs font-bold text-on-surface">{manual.readTime}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-on-surface-variant uppercase font-bold">Level</span>
                        <span className="text-xs font-bold text-primary">{manual.difficulty}</span>
                      </div>
                    </div>
                    <button className="p-2 bg-primary/10 rounded-lg hover:bg-primary text-primary hover:text-on-primary transition-all">
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
