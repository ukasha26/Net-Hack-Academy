import React from 'react';
import { Award, Printer } from 'lucide-react';
import { useAcademyStore } from '../store/useAcademyStore';
import { getLevelForXp } from '../data/colors';
import { getAllLessonsFlat } from '../data/modules';

export const CertificatePage: React.FC = () => {
  const userName = useAcademyStore((s) => s.userName);
  const setUserName = useAcademyStore((s) => s.setUserName);
  const xp = useAcademyStore((s) => s.xp);
  const completedLessons = useAcademyStore((s) => s.completedLessons);
  const capstonePassed = useAcademyStore((s) => s.capstonePassed);

  const completedCount = Object.values(completedLessons).filter(Boolean).length;
  const totalCount = getAllLessonsFlat().length;
  const level = getLevelForXp(xp);
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">
            Certificate of Completion
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Customize your name below and print or save as PDF.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl bg-[#00E5FF] text-[#0A0F1F] font-semibold text-xs flex items-center gap-2 hover:bg-[#33ECFF] transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <div className="flex items-center gap-3 no-print">
        <label htmlFor="cert-name" className="text-xs text-slate-300 shrink-0">
          Recipient Name:
        </label>
        <input
          id="cert-name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="flex-1 max-w-sm px-3 py-2 rounded-lg bg-[#11182E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
        />
      </div>

      {/* Printable Certificate Frame */}
      <div className="print-only-cert rounded-2xl bg-[#11182E] border-2 border-[#00E5FF]/60 p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
        <div className="text-xs font-mono tracking-widest uppercase text-[#00E5FF]">
          NetHack Academy · Virtual Cyber Range
        </div>

        <Award className="w-12 h-12 text-[#39FF14] mx-auto" />

        <div className="space-y-2">
          <div className="text-sm text-slate-400">This certifies that</div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            {userName || 'Cyber Learner'}
          </h2>
        </div>

        <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
          has actively practiced visual networking fundamentals, packet inspection, routing, firewall defense, and ethical security analysis in the NetHack Academy Cyber Range.
        </p>

        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-4 border-t border-white/15 text-xs font-mono">
          <div>
            <div className="text-slate-400">Rank Achieved</div>
            <div className="text-white font-semibold mt-1">{level.name}</div>
          </div>
          <div>
            <div className="text-slate-400">Lessons & XP</div>
            <div className="text-white font-semibold mt-1 tabular-nums">
              {completedCount}/{totalCount} · {xp} XP
            </div>
          </div>
          <div>
            <div className="text-slate-400">Capstone CTF</div>
            <div className="text-white font-semibold mt-1">
              {capstonePassed ? 'Verified Defender' : 'In Progress'}
            </div>
          </div>
        </div>

        <div className="pt-4 text-xs font-mono text-slate-400">
          Issued on {dateStr} · 100% Ethical & Educational Cyber Range
        </div>
      </div>
    </div>
  );
};
