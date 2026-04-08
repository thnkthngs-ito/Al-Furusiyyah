import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  CheckCircle2, 
  Circle, 
  Accessibility, 
  Watch, 
  Smartphone, 
  Radar, 
  ArrowRight, 
  Hourglass, 
  Heart, 
  Medal,
  Info,
  Bolt,
  Video
} from 'lucide-react';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [userName, setUserName] = useState('Archer');
  const navigate = useNavigate();

  const nextStep = (name?: string) => {
    if (name) {
      setUserName(name);
      localStorage.setItem('mamluk_user_name', name);
    }
    setStep(s => s + 1);
  };

  return (
    <div className="min-h-screen bg-surface-dim text-on-surface overflow-x-hidden">
      <AnimatePresence mode="wait">
        {step === 1 && <Step1Master key="step1" onNext={nextStep} />}
        {step === 2 && <Step2Sakinah key="step2" onNext={() => nextStep()} />}
        {step === 3 && <Step3Calibration key="step3" onNext={() => nextStep()} />}
        {step === 4 && <Step4Oath key="step4" onNext={() => nextStep()} />}
        {step === 5 && <Step5Ijaza key="step5" userName={userName} onFinish={() => navigate('/training')} />}
      </AnimatePresence>
    </div>
  );
}

function Step1Master({ onNext }: { onNext: (name: string) => void }) {
  const [name, setName] = useState('');

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12"
    >
      <div className="lg:col-span-7 flex flex-col gap-8">
        <div className="relative group">
          <div className="absolute -top-10 left-0 flex items-center gap-4">
            <span className="font-tactical text-xs tracking-[0.3em] text-primary/50 uppercase">System Sequence</span>
            <div className="flex gap-2">
              <div className="h-1 w-6 bg-primary"></div>
              <div className="h-1 w-6 bg-primary"></div>
              <div className="h-1 w-6 bg-primary/20"></div>
              <div className="h-1 w-6 bg-primary/20"></div>
              <div className="h-1 w-6 bg-primary/20"></div>
            </div>
            <span className="font-tactical text-xs text-primary font-bold">01 / 05</span>
          </div>
          
          <div className="aspect-[4/5] md:aspect-video rounded-xl overflow-hidden bg-surface-container-low border border-primary/10 relative holographic-glow">
            <img 
              src="https://picsum.photos/seed/archer-gold/1200/800"
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen"
              alt="Golden Silhouette"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-surface-bright/40 backdrop-blur-md rounded-lg border border-primary/20">
                  <p className="font-tactical text-[10px] text-primary tracking-widest uppercase mb-1">Master Signal</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></div>
                    <span className="text-sm font-bold text-on-surface">AI al-Ramī ACTIVE</span>
                  </div>
                </div>
                <div className="font-tactical text-right">
                  <p className="text-[10px] text-primary/60 uppercase">Reference Frame</p>
                  <p className="text-lg font-light text-on-surface">12th Century Mamluk</p>
                </div>
              </div>
              <div className="flex justify-between items-end">
                <div className="bg-surface-container-lowest/80 backdrop-blur-lg px-4 py-2 rounded border-l-2 border-primary">
                  <span className="text-xs font-tactical text-primary uppercase block">Symmetry Score</span>
                  <span className="text-2xl font-bold text-on-surface">98.4%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center">
                <Video className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-tactical font-bold text-on-surface tracking-tight">Real-Time Skeletal Tracking</h3>
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed">Your device's vision engine maps 32 key biometric points to ensure every draw mirrors the masters of old.</p>
          </div>
          <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center">
                <Bolt className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-tactical font-bold text-on-surface tracking-tight">Sunnah Alignment</h3>
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed">Philosophical and physical posture correction based on the sacred tradition of Ottoman and Mamluk masters.</p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-center gap-10">
        <div className="space-y-6">
          <h2 className="text-5xl md:text-6xl font-headline leading-[1.1] text-on-surface">
            Meet Your <br />
            <span className="text-primary text-glow italic">Master.</span>
          </h2>
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-tactical text-sm font-bold text-primary uppercase tracking-widest">AI al-Ramī</span>
          </div>
          <p className="text-xl text-on-surface-variant font-light leading-relaxed">
            Step into the <span className="text-on-surface font-medium underline decoration-primary/40 underline-offset-4">Golden Silhouette</span>. Our proprietary AR technology projects a 1:1 holographic tactical guide over your form.
          </p>
          
          <div className="space-y-2">
            <label className="font-tactical text-[10px] text-primary uppercase tracking-[0.3em] font-bold">Inscribe Your Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Archer Khalid"
              className="w-full bg-surface-container-low border border-primary/20 rounded-lg px-4 py-4 text-on-surface font-headline focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>
        <div className="space-y-6">
          <button 
            onClick={() => onNext(name || 'Archer')}
            className="w-full mamluk-gradient text-on-primary font-tactical font-bold py-5 rounded-lg flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
          >
            ALIGN WITH AI AL-RAMĪ
            <Bolt className="w-5 h-5" />
          </button>
          <div className="bg-surface-container-highest/30 p-4 rounded-lg border border-white/5 flex items-start gap-4">
            <Info className="w-5 h-5 text-tertiary shrink-0" />
            <p className="text-xs text-on-surface-variant leading-normal">
              To begin calibration, ensure your full body is visible to the camera. Optimal lighting enhances skeletal tracking accuracy by 40%.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Step2Sakinah({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-24 pb-32 px-6 max-w-lg mx-auto min-h-screen flex flex-col justify-center"
    >
      <div className="flex justify-between items-center mb-12 px-2">
        <div className="flex gap-1.5 items-center">
          <div className="h-1 w-8 bg-tertiary rounded-full"></div>
          <div className="h-1 w-8 bg-tertiary rounded-full"></div>
          <div className="h-1 w-12 bg-primary rounded-full shadow-[0_0_8px_rgba(242,202,80,0.4)]"></div>
          <div className="h-1 w-8 bg-surface-container-highest rounded-full"></div>
          <div className="h-1 w-8 bg-surface-container-highest rounded-full"></div>
        </div>
        <span className="font-headline text-primary text-xs tracking-widest uppercase">Step 03</span>
      </div>

      <div className="relative flex flex-col items-center mb-12">
        <div className="absolute inset-0 flex items-center justify-center -z-10">
          <div className="w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        </div>
        <div className="w-48 h-48 rounded-full bg-surface-container-low gold-leaf-border flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-2 border border-primary/5 rounded-full border-dashed"></div>
          <div className="flex flex-col items-center gap-2">
            <Heart className="w-16 h-16 text-primary fill-primary/20 animate-pulse" />
            <div className="flex flex-col items-center">
              <span className="font-headline text-2xl font-bold tracking-tighter text-on-surface">--</span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-primary/60 uppercase">BPM Sync</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center space-y-6">
        <h2 className="font-headline text-3xl font-bold text-on-surface tracking-tight">The Sakinah Connection</h2>
        <p className="text-on-surface-variant leading-relaxed text-sm">
          True mastery begins with internal stillness. Sync your heart rate to unlock real-time <span className="text-tertiary font-semibold">Sakinah tracking</span> during tactical archery sequences.
        </p>

        <div className="grid grid-cols-2 gap-4 py-4">
          <div className="bg-surface-container-low p-4 rounded-lg gold-leaf-border flex flex-col items-center gap-3 transition-colors hover:bg-surface-container-high group cursor-pointer">
            <Watch className="w-6 h-6 text-primary/40 group-hover:text-primary transition-colors" />
            <span className="font-label text-xs font-medium tracking-wide">Apple Watch</span>
          </div>
          <div className="bg-surface-container-low p-4 rounded-lg gold-leaf-border flex flex-col items-center gap-3 transition-colors hover:bg-surface-container-high group cursor-pointer">
            <Smartphone className="w-6 h-6 text-primary/40 group-hover:text-primary transition-colors" />
            <span className="font-label text-xs font-medium tracking-wide">WearOS</span>
          </div>
        </div>
      </div>

      <div className="mt-12 space-y-4">
        <button 
          onClick={onNext}
          className="w-full h-14 bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-bold uppercase tracking-[0.2em] rounded shadow-[0_0_20px_rgba(242,202,80,0.15)] flex items-center justify-center gap-3 group transition-all active:scale-[0.98]"
        >
          <span>Search for Watch</span>
          <Radar className="w-5 h-5 transition-transform group-hover:rotate-90" />
        </button>
        <button 
          onClick={onNext}
          className="w-full h-12 bg-transparent text-primary/60 font-label text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
        >
          I'll connect later
        </button>
      </div>
    </motion.div>
  );
}

function Step3Calibration({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-16 pb-24 min-h-screen relative flex flex-col items-center"
    >
      <div className="fixed inset-0 z-0 bg-[#0e0e10]">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMRGjdQ0QOfxh32FYZ8GaxZaXeR7vuFb2hyD5ea1-zTf3qRjm3SD8SHM-aL0XUsj53F3_DAaTvAaJiRj70xatK_-B36mkXyJ16zZ4cBcWmy_cODtOtEGsQLfy59ToeCROdSaSvHKqru_eNG0tB7r6CXZ7h92RfYSP_ssI8pLMQixIl7nKAj1FokzUqGEm1RH09tEfxnIKbL3ZI8ICQTCXB1C9A4XOemk1j0Z3BXQ8h6AAJbvAgpTldefHaNKw_hKerVmHgatNMmrE"
          className="w-full h-full object-cover opacity-40 grayscale"
          alt="Maidan"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-dim/80 via-transparent to-surface-dim/90"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg px-6 pt-12 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-end">
            <span className="font-headline text-primary uppercase tracking-[0.2em] text-sm">Calibration Phase</span>
            <span className="font-tactical text-primary text-xs opacity-80 tracking-widest">STEP 4 / 5</span>
          </div>
          <div className="w-full h-[2px] bg-outline-variant/30 overflow-hidden">
            <div className="h-full bg-primary w-[80%] shadow-[0_0_8px_rgba(242,202,80,0.5)]"></div>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-headline font-bold text-on-surface tracking-tight">The Maidan Calibration</h2>
          <p className="text-on-surface-variant font-body leading-relaxed text-sm">Align your sensory field to the ancient geometry of the training ground.</p>
        </div>

        <div className="relative aspect-[4/5] w-full rounded-xl gold-leaf-border bg-surface-container-low/40 backdrop-blur-md overflow-hidden flex items-center justify-center group">
          <div className="absolute bottom-12 w-full flex flex-col items-center pointer-events-none">
            <div className="w-[200px] h-4 border-l border-r border-primary/40 relative">
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-primary/20"></div>
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-tactical text-primary tracking-[0.3em] uppercase">10ft (3m) Tripod Range</div>
            </div>
            <div className="mt-2 w-1 h-1 bg-primary rounded-full animate-pulse shadow-[0_0_10px_#f2ca50]"></div>
          </div>

          <button className="flex flex-col items-center gap-3 group/btn transition-transform active:scale-95">
            <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center backdrop-blur-xl group-hover/btn:bg-primary/20 transition-colors">
              <Accessibility className="w-10 h-10 text-primary" />
            </div>
            <span className="font-headline text-xs text-primary tracking-[0.2em] uppercase">Ghost Master Preview</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <div className="flex items-center gap-4 p-4 rounded bg-surface-container-high/60 backdrop-blur-sm border-l-2 border-tertiary">
            <CheckCircle2 className="w-5 h-5 text-tertiary" />
            <span className="text-sm font-medium tracking-wide">Tripod Secured</span>
          </div>
          <div className="flex items-center gap-4 p-4 rounded bg-surface-container-high/60 backdrop-blur-sm border-l-2 border-primary">
            <Circle className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium tracking-wide">Lighting Optimal</span>
          </div>
          <div className="flex items-center gap-4 p-4 rounded bg-surface-container-high/60 backdrop-blur-sm border-l-2 border-primary">
            <Circle className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium tracking-wide">Full Body Visible</span>
          </div>
        </div>

        <button 
          onClick={onNext}
          className="w-full py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold uppercase tracking-[0.2em] rounded shadow-[0_0_20px_rgba(242,202,80,0.3)] hover:brightness-110 active:scale-[0.98] transition-all"
        >
          Run Diagnostics
        </button>
      </div>
    </motion.div>
  );
}

function Step4Oath({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="flex-grow flex flex-col items-center justify-center px-6 pt-12 pb-24 relative overflow-hidden min-h-screen"
    >
      <div className="absolute -top-20 -right-20 opacity-[0.03] pointer-events-none select-none">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC6nFmslwDAQn79qap4Uk9NfGmKYxcCV2G-IKiLnrgDEhzmqDIRN2fuJhxlDFyb3ya4K2hOCKTkXLxCZBwoicHN1pmamzDr57eM8BlkBpXCHbkmgnxrUQaZ5Ft4WbxSt4K8KjiSwXqNkAH-nSsZ5mZek544FsTRRommQAmxyEVOFmx3sNIbdJrkv-mTk3D4_a28kMNLSztQKpz1srFFmCjCgswEkUPp0FS9p7CicttxCgSCu5pDTpE3iDyhZmLBuv-1LFj1l_1IHY"
          className="w-[600px] h-[600px] object-contain"
          alt="Calligraphy"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="text-center mb-12 max-w-2xl">
        <span className="font-label text-xs tracking-[0.3em] uppercase text-primary mb-4 block">The Final Gate</span>
        <h1 className="font-headline text-5xl md:text-6xl text-primary drop-shadow-[0_0_15px_rgba(242,202,80,0.2)] mb-6">Take the Oath</h1>
        <p className="text-on-surface-variant text-lg font-light leading-relaxed">
          To enter the academy of <span className="text-primary font-medium">AL-FURŪSIYYA</span> is to bind your spirit to the ancient code of the Mamluk warriors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-16">
        {[
          { title: 'Sabr (Patience)', desc: 'The archer waits for the breath between heartbeats. Discipline is the quiet strength.', icon: Hourglass, label: 'The Shield of the Heart' },
          { title: 'Ikhlas (Sincerity)', desc: 'Action without intent is a hollow shell. Every strike must be dedicated to Truth.', icon: Shield, label: 'The Inner Compass' },
          { title: 'Mastery (Excellence)', desc: 'The pursuit of perfection is a journey without an end. We refine our craft.', icon: Medal, label: "The Razor's Edge" },
        ].map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-container-low p-8 rounded-lg relative overflow-hidden group border border-outline-variant/10"
          >
            <div className="mb-6 flex items-center justify-between">
              <p.icon className="w-10 h-10 text-primary" />
              <span className="font-headline text-primary/20 text-4xl">0{i+1}</span>
            </div>
            <h3 className="font-headline text-2xl text-primary mb-3">{p.title}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-4">{p.desc}</p>
            <div className="pt-4 border-t border-outline-variant/10 text-[10px] uppercase tracking-widest text-primary/40 font-semibold">
              {p.label}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="w-full max-w-md text-center flex flex-col items-center">
        <div className="mb-8 p-6 bg-surface-container-lowest gold-leaf-border rounded-lg w-full">
          <p className="font-label text-xs text-primary/80 leading-relaxed italic">
            "I bear witness that the path of the Faris is one of justice, mercy, and unyielding discipline."
          </p>
        </div>
        <button 
          onClick={onNext}
          className="mamluk-gradient text-on-primary font-headline text-xl py-5 px-12 rounded-lg w-full hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(242,202,80,0.2)] flex items-center justify-center gap-3 group"
        >
          I Commit to the Path
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

function Step5Ijaza({ userName, onFinish }: { userName: string, onFinish: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center p-6"
    >
      <div className="max-w-4xl w-full relative bg-surface-container-low rounded-xl gold-leaf-border p-8 md:p-16 overflow-hidden shadow-2xl backdrop-blur-sm">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none flex items-center justify-center">
          <span className="text-[30rem] font-headline rotate-12">فارس</span>
        </div>
        
        <div className="flex flex-col items-center text-center space-y-8 relative z-10">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 12 }}
            className="w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-primary/30 flex items-center justify-center bg-surface-container-high/50 shadow-[0_0_60px_rgba(242,202,80,0.1)]"
          >
            <Shield className="w-16 h-16 md:w-24 md:h-24 text-primary fill-primary/10" />
            <div className="absolute inset-0 rounded-full border border-primary/20 animate-ping opacity-20"></div>
          </motion.div>

          <div className="space-y-4">
            <span className="font-tactical text-primary text-sm uppercase tracking-[0.3em] font-bold">New Rank Attained</span>
            <h1 className="font-headline text-4xl md:text-7xl text-on-surface tracking-tight">Ijaza of the Bow</h1>
          </div>

          <div className="max-w-2xl py-8 border-y border-outline-variant/20">
            <p className="font-body text-lg md:text-xl text-on-surface-variant leading-relaxed">
              By the authority of the Grand Masters of the Al-Furusiyya Academy, let it be known that the title and rights of the Path are hereby
            </p>
            <div className="my-6">
              <p className="font-headline text-3xl md:text-5xl text-primary uppercase">Granted to {userName}</p>
              <div className="h-0.5 w-24 bg-primary mx-auto mt-4"></div>
            </div>
            <p className="font-tactical text-2xl md:text-3xl text-primary/60 font-light">Rank of Faris</p>
          </div>

          <button 
            onClick={onFinish}
            className="w-full max-w-sm mamluk-gradient text-on-primary font-tactical font-bold py-4 rounded-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-3"
          >
            Enter the Academy
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
