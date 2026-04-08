/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, LayoutGrid, BookOpen, Users, User, Menu } from 'lucide-react';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import Training from './pages/Training';
import Library from './pages/Collection';
import Investigation from './pages/Investigation';
import ScholarStudy from './pages/ScholarStudy';
import Comparison from './pages/Comparison';
import Caravan from './pages/Leaderboard';
import QuestMap from './pages/QuestMap';
import Profile from './pages/MasteryGallery';
import Dashboard from './pages/Dashboard';
import Analysis from './pages/Analysis';
import Sakinah from './pages/Sakinah';
import CaravanTribute from './pages/CaravanTribute';
import Wisdom from './pages/Wisdom';

function Navigation() {
  const location = useLocation();
  const hideNav = location.pathname === '/onboarding';

  if (hideNav) return null;

  const navItems = [
    { path: '/', icon: LayoutGrid, label: 'HUD' },
    { path: '/profile', icon: Shield, label: 'Virtues' },
    { path: '/library', icon: BookOpen, label: 'Library' },
    { path: '/caravan', icon: Users, label: 'Caravan' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 bg-neutral-950/90 backdrop-blur-2xl border-t border-primary/10 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] flex justify-around items-center h-20 pb-safe px-4">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`relative flex flex-col items-center justify-center py-2 px-6 transition-all duration-300 ${
              isActive ? 'text-surface scale-110' : 'text-on-surface-variant hover:text-primary/60'
            }`}
          >
            <item.icon className={`w-6 h-6 mb-1 relative z-10 ${isActive ? 'fill-surface/20' : ''}`} />
            <span className="font-tactical text-[10px] font-bold uppercase tracking-tighter relative z-10">
              {item.label}
            </span>
            {isActive && (
              <motion.div
                layoutId="nav-active"
                className="absolute inset-0 bg-gradient-to-br from-primary to-primary-container rounded-lg shadow-[0_0_20px_rgba(242,202,80,0.3)] z-0"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function TopBar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isLanding = location.pathname === '/onboarding';

  if (isLanding) return null;

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-xl border-b border-primary/10 flex justify-between items-center px-6 h-16 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-4">
          <Menu 
            className="w-6 h-6 text-primary cursor-pointer hover:text-primary/80 transition-colors" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          />
          <Link to="/" className="text-lg font-bold tracking-[0.2em] text-primary drop-shadow-[0_0_10px_rgba(242,202,80,0.4)] font-headline uppercase">
            ARCHIVE'S QUEST
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-[10px] text-primary/60 font-bold uppercase tracking-widest">Master Archer</span>
            <span className="text-xs font-bold text-primary">ELITE UNIT</span>
          </div>
          <Link to="/profile" className="w-10 h-10 rounded-full border border-primary/30 p-0.5 overflow-hidden hover:border-primary transition-colors">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIZeMlpFRBt9X46L-fF9Avx2MdxVfWSXA_nhYnXY2SpDtAccMy5lpq0VmUzqi6IrUoxeLEr4_YGR8cHTTCS225CCfwCdFH3m33FJn-caxm-aSzi8Tk69EKyITeNUrcVp79c9BEFLdegZyLVXjPp6K4DDALYv8fABV8AyQHz86gQ72qw8y4osjUrnwpUyG2KR3IQCiVaGGHIXlm1Ax2YiIWBPMiV-h85Tdy7U5pChtmT7JqqPvQPLd9c9e4QY2DZHZ2I0Efosr_R1U"
              alt="Profile"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </Link>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="fixed left-0 top-0 bottom-0 w-72 z-[70] bg-surface border-r border-primary/10 p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-headline text-xl text-primary font-bold tracking-widest uppercase">Menu</span>
                <Menu className="w-6 h-6 text-on-surface-variant cursor-pointer" onClick={() => setIsMenuOpen(false)} />
              </div>
              
              <div className="flex flex-col gap-4">
                {[
                  { path: '/', label: 'Dashboard', icon: LayoutGrid },
                  { path: '/training', label: 'AR Training', icon: Shield },
                  { path: '/analysis', label: 'Tactical Analysis', icon: Users },
                  { path: '/library', label: 'Heritage Library', icon: BookOpen },
                  { path: '/profile', label: 'Mastery Gallery', icon: User },
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-primary/10 transition-colors group"
                  >
                    <item.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    <span className="font-tactical text-sm font-bold uppercase tracking-widest text-on-surface">{item.label}</span>
                  </Link>
                ))}
              </div>
              
              <div className="mt-auto pt-6 border-t border-primary/10">
                <p className="text-[10px] text-on-surface-variant uppercase tracking-widest text-center italic">
                  "The archer is the bow, the bow is the spirit."
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <TopBar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/training" element={<Training />} />
              <Route path="/library" element={<Library />} />
              <Route path="/library/investigation" element={<Investigation />} />
              <Route path="/library/study" element={<ScholarStudy />} />
              <Route path="/library/comparison" element={<Comparison />} />
              <Route path="/caravan" element={<Caravan />} />
              <Route path="/caravan/map" element={<QuestMap />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/analysis" element={<Analysis />} />
              <Route path="/sakinah" element={<Sakinah />} />
              <Route path="/caravan/tribute" element={<CaravanTribute />} />
              <Route path="/library/wisdom" element={<Wisdom />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Navigation />
      </div>
    </Router>
  );
}
