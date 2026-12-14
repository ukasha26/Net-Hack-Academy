import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { useAcademyStore } from '../store/useAcademyStore';
import { SkillTrack } from '../types/academy';
import { PakitMascot } from '../components/visuals/PakitMascot';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const completeOnboarding = useAcademyStore((s) => s.completeOnboarding);
  const existingName = useAcademyStore((s) => s.userName);

  const [ethicsChecked, setEthicsChecked] = useState(false);
  const [name, setName] = useState(existingName === 'Cyber Learner' ? '' : existingName);
  const [q1, setQ1] = useState<SkillTrack>('beginner');
  const [q2, setQ2] = useState<'none' | 'some' | 'solid'>('none');
  const [q3, setQ3] = useState<'none' | 'cli' | 'sec'>('none');

  const computeRecommendation = (): { track: SkillTrack; moduleId: string; title: string } => {
    if (q1 === 'beginner' || q2 === 'none') {
      return {
        track: 'beginner',
        moduleId: 'mod-00',
        title: 'Module 00 — Foundations (Zero to Bits)',
      };
    }
    if (q1 === 'advanced' && q2 === 'solid' && q3 === 'sec') {
      return {
        track: 'advanced',
        moduleId: 'mod-06',
        title: 'Module 06 — Routing, Switching & Security',
      };
    }
    return {
      track: 'intermediate',
      moduleId: 'mod-02',
      title: 'Module 02 — Network Devices & Addressing',
    };
  };

  const rec = computeRecommendation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ethicsChecked) return;
    completeOnboarding(rec.track, rec.moduleId, name || 'Cyber Learner');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-cyber-grid flex items-center justify-center p-4 sm:p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl rounded-2xl bg-[#11182E] border border-white/15 p-6 sm:p-8 space-y-6 shadow-2xl"
      >
        <div className="flex items-center gap-4">
          <PakitMascot size={48} mood="happy" />
          <div>
            <div className="text-xs font-mono text-[#00E5FF]">Quick Setup · 3 Questions</div>
            <h1 className="font-display font-bold text-2xl text-white">
              Welcome to NetHack Academy
            </h1>
          </div>
        </div>

        {/* Name for Certificate */}
        <div className="space-y-1.5">
          <label htmlFor="learner-name" className="text-xs font-medium text-slate-300">
            Your Name (for your Completion Certificate)
          </label>
          <input
            id="learner-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Ayesha Khan or Hamza Ali"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0F1F] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
          />
        </div>

        {/* Q1 */}
        <div className="space-y-2">
          <div className="text-sm font-medium text-white">
            1. Aapka current networking knowledge level kya hai?
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(
              [
                { id: 'beginner', label: 'Bilkul beginner (Zero)' },
                { id: 'intermediate', label: 'Thora aata hai' },
                { id: 'advanced', label: 'Pehle se knowledge hai' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setQ1(opt.id)}
                className={`p-3 rounded-xl border text-xs text-left transition-colors cursor-pointer ${
                  q1 === opt.id
                    ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-white font-semibold'
                    : 'bg-[#0A0F1F] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Q2 */}
        <div className="space-y-2">
          <div className="text-sm font-medium text-white">
            2. Kya aap binary, IP addresses aur subnetting samajhte hain?
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(
              [
                { id: 'none', label: 'Nahi, shuru se seekhna hai' },
                { id: 'some', label: 'Basic IP pata hai' },
                { id: 'solid', label: 'Haan, CIDR bhi aata hai' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setQ2(opt.id)}
                className={`p-3 rounded-xl border text-xs text-left transition-colors cursor-pointer ${
                  q2 === opt.id
                    ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-white font-semibold'
                    : 'bg-[#0A0F1F] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Q3 */}
        <div className="space-y-2">
          <div className="text-sm font-medium text-white">
            3. Linux terminal ya security tools (Nmap/Wireshark) kabhi chalaye hain?
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(
              [
                { id: 'none', label: 'Kabhi nahi' },
                { id: 'cli', label: 'Basic terminal commands' },
                { id: 'sec', label: 'Haan, basic tools use kiye' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setQ3(opt.id)}
                className={`p-3 rounded-xl border text-xs text-left transition-colors cursor-pointer ${
                  q3 === opt.id
                    ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-white font-semibold'
                    : 'bg-[#0A0F1F] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Recommendation preview */}
        <div className="rounded-xl bg-[#0A0F1F] border border-[#00E5FF]/35 p-3.5 text-xs">
          <span className="text-slate-400">Recommended Starting Point: </span>
          <strong className="text-[#00E5FF] font-mono">{rec.title}</strong>
        </div>

        {/* Mandatory Ethics & Safety Pledge */}
        <label className="flex items-start gap-3 p-4 rounded-xl bg-[#39FF14]/10 border border-[#39FF14]/35 cursor-pointer">
          <input
            type="checkbox"
            checked={ethicsChecked}
            onChange={(e) => setEthicsChecked(e.target.checked)}
            className="mt-1 accent-[#39FF14]"
          />
          <div className="text-xs space-y-1">
            <div className="font-semibold text-[#39FF14] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Ethical & Legal Pledge (Mandatory)</span>
            </div>
            <p className="text-slate-200 leading-relaxed">
              "Ye platform sirf educational aur ethical hacking ke liye hai. Kisi ki permission ke bagair kisi real network ya system par attack karna gair-qanooni (illegal) hai."
            </p>
          </div>
        </label>

        <button
          type="submit"
          disabled={!ethicsChecked}
          className="w-full py-3 rounded-xl bg-[#00E5FF] text-[#0A0F1F] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#33ECFF] disabled:opacity-40 transition-colors cursor-pointer"
        >
          <span>Enter Virtual Cyber Range</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
