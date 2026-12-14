import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Share2,
  Terminal,
  SearchCode,
  Layers,
  BookOpen,
  Compass,
  Scale,
  Flag,
  Award,
  Menu,
  X,
  Accessibility,
} from 'lucide-react';
import { useAcademyStore } from '../../store/useAcademyStore';
import { XPBar, BadgeModal } from '../gamification/GamificationWidgets';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Learning Path', icon: LayoutDashboard },
  { to: '/playground', label: 'Network Playground', icon: Share2 },
  { to: '/terminal', label: 'Terminal Simulator', icon: Terminal },
  { to: '/inspector', label: 'Packet Inspector', icon: SearchCode },
  { to: '/revision', label: 'Revision Deck', icon: Layers },
  { to: '/glossary', label: 'Glossary & Sheets', icon: BookOpen },
  { to: '/ctf', label: 'Capstone CTF', icon: Flag },
  { to: '/roadmap', label: 'Career Roadmap', icon: Compass },
  { to: '/certificate', label: 'Certificate', icon: Award },
  { to: '/ethics', label: 'Legal & Ethics', icon: Scale },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useAcademyStore((s) => s.reducedMotionOverride);
  const toggleReducedMotion = useAcademyStore((s) => s.toggleReducedMotion);
  const location = useLocation();

  return (
    <div className={`min-h-screen bg-[#0A0F1F] text-slate-100 flex ${reducedMotion ? 'reduced-motion' : ''}`}>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#11182E] border-r border-white/10 z-30 no-print">
        <div className="px-5 py-5 border-b border-white/10">
          <Link to="/" className="font-display font-bold text-lg tracking-tight text-white whitespace-nowrap">
            NetHack Academy
          </Link>
        </div>

        <div className="p-4">
          <XPBar />
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/35'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <button
            type="button"
            onClick={toggleReducedMotion}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
              reducedMotion
                ? 'bg-[#00E5FF]/15 border-[#00E5FF]/40 text-[#00E5FF]'
                : 'bg-[#0A0F1F] border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2">
              <Accessibility className="w-3.5 h-3.5" />
              <span>Reduced Motion</span>
            </span>
            <span className="font-mono">{reducedMotion ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Mobile Top Bar (compact, <= 15% height) */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#11182E]/95 backdrop-blur border-b border-white/10 no-print">
          <Link to="/" className="font-display font-bold text-base text-white whitespace-nowrap">
            NetHack Academy
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 rounded-lg bg-[#0A0F1F] border border-white/10 text-slate-200 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black/70" onClick={() => setMobileOpen(false)}>
            <div
              className="w-72 h-full bg-[#11182E] border-r border-white/10 p-4 flex flex-col gap-3 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="font-display font-bold text-base text-white">NetHack Academy</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <XPBar />
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname.startsWith(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium ${
                        active
                          ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/35'
                          : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
              <button
                type="button"
                onClick={toggleReducedMotion}
                className="mt-auto flex items-center justify-between px-3 py-2 rounded-lg text-xs bg-[#0A0F1F] border border-white/10 text-slate-300"
              >
                <span>Reduced Motion</span>
                <span className="font-mono">{reducedMotion ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
      </div>

      <BadgeModal />
    </div>
  );
};
