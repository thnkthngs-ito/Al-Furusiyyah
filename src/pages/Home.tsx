import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Swords, Wind, Map } from 'lucide-react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen pt-16 overflow-hidden bg-[radial-gradient(circle_at_center,_#1c1b1d_0%,_#0e0e10_100%)]"
    >
      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <div className="text-[40rem] font-headline">弓</div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-6 text-center">
        {/* AR Silhouette Container */}
        <div className="relative w-full max-w-lg aspect-square mb-8 flex items-center justify-center">
          {/* Glowing Halo */}
          <div className="absolute w-80 h-80 bg-primary/10 rounded-full blur-[80px]"></div>
          
          {/* Main Visual */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1.1, opacity: 0.9 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNM_h8XgAKjCyOgj6SY1HUTPxyHLpV7b0cyOWf9DpMw8xNpRUn5SUW0mNdU9JM-AX54G1kAJMR_IptfTJUTaARmHad7XjPjIVL-x3MpbOrg7nY-ht_OhesQxUhv25zwUaBS2J6fdqtoDqai5tVdS73Fi42mkU6BrqKYCrgI1jYGZ1UQemAtIPvTsj5NOlCYyyA4Q-p28mjIMKmlIMIhFmz1XptobR8bgrfisTtgfs0C9XM_KC7uBSNqALoB3OtbSE0r7tbWastq9w"
              alt="Archer Silhouette"
              className="w-full h-full object-contain mix-blend-screen"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* HUD Decorative Elements */}
          <div className="absolute inset-0 border border-primary/5 rounded-full animate-[spin_20s_linear_infinite]"></div>
          <div className="absolute inset-4 border border-primary/10 rounded-full border-dashed animate-[spin_35s_linear_infinite_reverse]"></div>
          
          {/* Tactical Metadata Labels */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute top-1/4 -right-8 glass-panel p-3 rounded-lg border-l-2 border-primary"
          >
            <div className="text-[10px] text-primary/50 uppercase tracking-tighter mb-1">Calibration</div>
            <div className="text-sm font-bold font-tactical tracking-widest text-primary">HUD.ACTV_042</div>
          </motion.div>

          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="absolute bottom-1/4 -left-8 glass-panel p-3 rounded-lg border-r-2 border-primary"
          >
            <div className="text-[10px] text-primary/50 uppercase tracking-tighter mb-1">System State</div>
            <div className="text-sm font-bold font-tactical tracking-widest text-tertiary uppercase">Ready</div>
          </motion.div>
        </div>

        {/* Headlines */}
        <div className="max-w-2xl space-y-6">
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-headline text-5xl md:text-7xl lg:text-8xl text-primary drop-shadow-[0_0_20px_rgba(242,202,80,0.4)] tracking-tight"
          >
            Bismillah, Archer
          </motion.h2>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-on-surface-variant font-body text-lg md:text-xl font-light tracking-wide max-w-md mx-auto leading-relaxed"
          >
            The path of the warrior is carved through discipline and divine focus. Your tactical training begins now.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="pt-8 flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link 
              to="/onboarding"
              className="group relative px-10 py-4 bg-primary text-on-primary font-bold tracking-[0.2em] uppercase text-sm rounded shadow-[0_0_40px_rgba(242,202,80,0.2)] hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">Start Your Journey</span>
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Link>
            <button className="flex items-center gap-2 text-primary/70 hover:text-primary transition-colors text-xs font-bold uppercase tracking-[0.2em]">
              <span>Manual of Arms</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Page Details (Furusiyya Metrics) */}
      <div className="px-6 pb-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Heritage', value: '12th Century', icon: Shield },
            { label: 'Discipline', value: 'Tactical HUD', icon: Swords },
            { label: 'Atmosphere', value: 'Desert Ambient', icon: Wind },
            { label: 'Path', value: 'Al-Furūsiyya', icon: Map },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="glass-panel p-6 border-primary/5 group hover:border-primary/20 transition-colors"
            >
              <div className="text-primary/40 text-[10px] uppercase tracking-widest mb-2 font-label">{item.label}</div>
              <div className="text-2xl font-headline text-primary">{item.value}</div>
              <div className="mt-2 h-[2px] bg-primary/20 w-12 group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
