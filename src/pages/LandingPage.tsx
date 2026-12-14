import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Play,
  ArrowRight,
  Laptop,
  Router,
  Shield,
  Server,
  Eye,
  Wrench,
  ZapOff,
  ShieldCheck,
} from 'lucide-react';
import { ALL_MODULES } from '../data/modules';
import { useAcademyStore } from '../store/useAcademyStore';
import { PakitMascot } from '../components/visuals/PakitMascot';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const onboardingComplete = useAcademyStore((s) => s.onboardingComplete);
  const reducedMotion = useAcademyStore((s) => s.reducedMotionOverride);
  const totalLessons = ALL_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);

  const handleStart = () => {
    navigate(onboardingComplete ? '/dashboard' : '/onboarding');
  };

  return (
    <div className="min-h-screen bg-cyber-grid text-slate-100">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="max-w-[1280px] mx-auto flex items-center justify-between gap-8 px-6 py-5 border-b border-white/10">
        <Link
          to="/"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          NetHack Academy
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <a href="#how-it-works" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            How It Works
          </a>
          <a href="#curriculum" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Curriculum
          </a>
          <Link to="/playground" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Cyber Range
          </Link>
          <Link to="/roadmap" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Career Roadmap
          </Link>
          <Link to="/ethics" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Ethics
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleStart}
            className="px-4 py-2 rounded-lg bg-[#00E5FF] text-[#0A0F1F] text-xs font-semibold hover:bg-[#33ECFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {onboardingComplete ? 'Open Dashboard' : 'Start Learning'}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-[1280px] mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="text-xs font-mono text-[#00E5FF]">
              Visual-First Networking & Ethical Hacking Academy · Roman Urdu + English
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl text-white leading-[1.12] [text-wrap:balance]">
              Seekho Networking. Banao Hacker Mindset.
            </h1>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              Zero prior knowledge se shuru karein. Har concept ko chalta phirta dekhein — Network Nagar ki kahaniyon, interactive labs, aur 100% simulated cyber range ke saath.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={handleStart}
                className="px-6 py-3 rounded-xl bg-[#00E5FF] text-[#0A0F1F] font-semibold text-sm flex items-center gap-2 hover:bg-[#33ECFF] transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Learning</span>
              </button>
              <Link
                to="/terminal"
                className="px-5 py-3 rounded-xl bg-[#11182E] border border-white/15 text-slate-200 font-medium text-sm flex items-center gap-2 hover:border-[#00E5FF]/50 transition-colors"
              >
                <span>Open Terminal Simulator</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Animated Network Map Hero Visual */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-2xl bg-[#11182E] border border-white/10 p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Network Nagar Live Simulation</span>
                <span className="text-[#39FF14]">Pakit in Transit</span>
              </div>

              {/* Animated SVG Topology */}
              <div className="relative h-52 my-4">
                <svg viewBox="0 0 500 180" className="w-full h-full">
                  <line x1="70" y1="90" x2="200" y2="90" stroke="#334155" strokeWidth="2.5" strokeDasharray="5 5" />
                  <line x1="200" y1="90" x2="330" y2="90" stroke="#334155" strokeWidth="2.5" strokeDasharray="5 5" />
                  <line x1="330" y1="90" x2="435" y2="90" stroke="#334155" strokeWidth="2.5" strokeDasharray="5 5" />
                </svg>

                {/* Nodes */}
                {[
                  { x: '14%', label: 'Aapka PC', sub: '192.168.1.10', Icon: Laptop, color: '#00E5FF' },
                  { x: '40%', label: 'Main Chowk', sub: 'Router / NAT', Icon: Router, color: '#F59E0B' },
                  { x: '66%', label: 'Chowkidar', sub: 'Firewall :443', Icon: Shield, color: '#39FF14' },
                  { x: '87%', label: 'Web Server', sub: 'Encrypted TLS', Icon: Server, color: '#8B5CF6' },
                ].map((n) => (
                  <div
                    key={n.label}
                    style={{ left: n.x, top: '50%' }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                  >
                    <div
                      className="w-12 h-12 rounded-xl bg-[#0A0F1F] border flex items-center justify-center"
                      style={{ borderColor: `${n.color}66` }}
                    >
                      <n.Icon className="w-5 h-5" style={{ color: n.color }} />
                    </div>
                    <span className="mt-1.5 text-[11px] font-mono text-white font-semibold whitespace-nowrap">
                      {n.label}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">
                      {n.sub}
                    </span>
                  </div>
                ))}

                {/* Traveling Pakit Mascot */}
                <motion.div
                  animate={
                    reducedMotion
                      ? { left: '52%' }
                      : { left: ['14%', '40%', '66%', '87%', '14%'] }
                  }
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ top: '26%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <PakitMascot size={38} label="Pakit" reducedMotion={reducedMotion} />
                </motion.div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs font-mono text-slate-400">
                <span>Cyan = Data · Purple = Encrypted · Green = Allowed · Red = Blocked</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof / Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {[
            { value: '14 Modules', sub: 'Module 00 Bits to Module 13 Defense' },
            { value: `${totalLessons}+ Micro-Lessons`, sub: '3–6 min each, one idea per lesson' },
            { value: '100% Visual & Practical', sub: 'Animations, labs & live tables' },
            { value: 'Roman Urdu + English', sub: 'Toggle anytime on any card' },
          ].map((stat) => (
            <div
              key={stat.value}
              className="rounded-xl bg-[#11182E] border border-white/10 p-4"
            >
              <div className="font-display font-bold text-lg text-white tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 mt-1">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How You Will Learn Strip */}
      <section id="how-it-works" className="max-w-[1280px] mx-auto px-6 py-10 border-t border-white/10">
        <div className="mb-6">
          <h2 className="font-display font-bold text-2xl text-white">How You Will Learn</h2>
          <p className="text-sm text-slate-400 mt-1">
            Every single micro-lesson follows a proven 4-step visual cycle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: '01. See Network Nagar',
              desc: 'Start with an everyday Pakistani analogy (Dak Khana, Chowkidar, Ghar ke Darwaze) before any technical jargon.',
              Icon: Eye,
              color: '#00E5FF',
            },
            {
              title: '02. Control Pakit Live',
              desc: 'Play, pause, step through, slow down (0.25x), zoom into bits/hex, and watch routing/MAC tables update live.',
              Icon: Wrench,
              color: '#8B5CF6',
            },
            {
              title: '03. Break & Fix It',
              desc: 'Cut cables, misconfigure subnets, or trigger fake attacks to see exactly why networks fail — then fix them.',
              Icon: ZapOff,
              color: '#FF4D6A',
            },
            {
              title: '04. Think Like a Defender',
              desc: 'Pair every networking topic with how attackers abuse it and how SOC engineers defend it.',
              Icon: ShieldCheck,
              color: '#39FF14',
            },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-3"
            >
              <step.Icon className="w-5 h-5" style={{ color: step.color }} />
              <h3 className="font-display font-semibold text-base text-white">{step.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmap Preview */}
      <section id="curriculum" className="max-w-[1280px] mx-auto px-6 py-10 border-t border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-white">Complete 14-Module Roadmap</h2>
            <p className="text-sm text-slate-400 mt-1">
              Bottom-up from bits & cables to real-world SOC defense and Capstone CTF.
            </p>
          </div>
          <button
            type="button"
            onClick={handleStart}
            className="text-xs font-medium text-[#00E5FF] hover:underline cursor-pointer"
          >
            Start Module 00 →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_MODULES.map((mod) => (
            <Link
              key={mod.id}
              to={`/module/${mod.id}`}
              className="rounded-xl bg-[#11182E] border border-white/10 hover:border-[#00E5FF]/50 p-4 transition-colors block"
            >
              <div className="text-xs font-mono text-[#00E5FF]">
                Module {mod.number} · {mod.lessons.length} Lessons
              </div>
              <h3 className="font-display font-semibold text-base text-white mt-1">{mod.title}</h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{mod.taglineRoman}</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="max-w-[1280px] mx-auto px-6 py-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
        <span>NetHack Academy · 100% Client-Side Educational Cyber Range</span>
        <div className="flex items-center gap-6">
          <Link to="/ethics" className="hover:text-white">Legal & Ethical Hacking</Link>
          <Link to="/glossary" className="hover:text-white">Glossary</Link>
          <Link to="/roadmap" className="hover:text-white">Career Roadmap</Link>
        </div>
      </footer>
    </div>
  );
};
