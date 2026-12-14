import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  PlayCircle,
  AlertTriangle,
  Award,
  Flame,
  ArrowRight,
  Flag,
} from 'lucide-react';
import { ALL_MODULES, getAllLessonsFlat } from '../data/modules';
import { useAcademyStore } from '../store/useAcademyStore';
import { getLevelForXp } from '../data/colors';
import { BADGES } from '../data/badges';

export const DashboardPage: React.FC = () => {
  const completedLessons = useAcademyStore((s) => s.completedLessons);
  const struggledLessons = useAcademyStore((s) => s.struggledLessons);
  const unlockedBadges = useAcademyStore((s) => s.unlockedBadges);
  const xp = useAcademyStore((s) => s.xp);
  const streak = useAcademyStore((s) => s.streak);
  const userName = useAcademyStore((s) => s.userName);
  const lastVisited = useAcademyStore((s) => s.lastVisitedLesson);
  const recommendedModuleId = useAcademyStore((s) => s.recommendedModuleId);

  const allFlat = getAllLessonsFlat();
  const completedCount = Object.values(completedLessons).filter(Boolean).length;
  const totalCount = allFlat.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const level = getLevelForXp(xp);

  const continueTarget =
    lastVisited ??
    (() => {
      const next = allFlat.find((x) => !completedLessons[x.lesson.id]);
      return next
        ? { moduleId: next.module.id, lessonId: next.lesson.id }
        : { moduleId: recommendedModuleId, lessonId: 'm00-01' };
    })();

  const weakItems = struggledLessons
    .map((id) => allFlat.find((x) => x.lesson.id === id))
    .filter(Boolean);

  return (
    <div className="space-y-8">
      {/* Top Hero Summary */}
      <div className="rounded-2xl bg-[#11182E] border border-white/10 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="text-xs font-mono text-[#00E5FF]">
            {userName} · {level.name}
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Your Cyber Range Learning Path
          </h1>
          <p className="text-sm text-slate-300">
            Follow the zigzag modules step by step, or jump directly to any topic you want to practice.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {/* Progress Ring */}
          <div className="flex items-center gap-3">
            <svg width="64" height="64" viewBox="0 0 64 64" className="shrink-0">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#1E293B" strokeWidth="6" />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="#00E5FF"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={163.36}
                strokeDashoffset={163.36 - (163.36 * progressPct) / 100}
                transform="rotate(-90 32 32)"
              />
              <text
                x="32"
                y="36"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="12"
                fontFamily="JetBrains Mono"
                fontWeight="700"
              >
                {progressPct}%
              </text>
            </svg>
            <div className="text-xs">
              <div className="font-mono font-semibold text-white tabular-nums">
                {completedCount}/{totalCount} Lessons
              </div>
              <div className="text-slate-400 flex items-center gap-1 mt-0.5">
                <Flame className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>{streak} day streak · {xp} XP</span>
              </div>
            </div>
          </div>

          <Link
            to={`/module/${continueTarget.moduleId}?lesson=${continueTarget.lessonId}`}
            className="px-5 py-3 rounded-xl bg-[#00E5FF] text-[#0A0F1F] font-semibold text-xs flex items-center gap-2 hover:bg-[#33ECFF] transition-colors whitespace-nowrap"
          >
            <PlayCircle className="w-4 h-4" />
            <span>Continue Where You Left Off</span>
          </Link>
        </div>
      </div>

      {/* Main Split: Zigzag Path + Weak Topics & Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Zigzag Module Path */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-lg text-white">
              Modules 00 – 13 Zigzag Path
            </h2>
            <span className="text-xs font-mono text-slate-400">All modules unlocked for exploration</span>
          </div>

          <div className="space-y-4">
            {ALL_MODULES.map((mod, idx) => {
              const modDone = mod.lessons.filter((l) => completedLessons[l.id]).length;
              const isAllDone = modDone === mod.lessons.length;
              const isRecommended = mod.id === recommendedModuleId;
              const offsetClass =
                idx % 3 === 1 ? 'sm:ml-10' : idx % 3 === 2 ? 'sm:ml-20' : '';

              return (
                <div
                  key={mod.id}
                  className={`rounded-2xl bg-[#11182E] border p-5 transition-colors ${offsetClass} ${
                    isAllDone
                      ? 'border-[#39FF14]/45'
                      : isRecommended
                      ? 'border-[#00E5FF]/50'
                      : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-mono text-[#00E5FF]">
                        Module {mod.number} · {modDone}/{mod.lessons.length} completed
                        {isRecommended ? ' · Recommended Start' : ''}
                      </div>
                      <h3 className="font-display font-bold text-lg text-white mt-0.5">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">{mod.taglineRoman}</p>
                    </div>

                    <Link
                      to={`/module/${mod.id}`}
                      className="px-4 py-2 rounded-xl bg-[#0A0F1F] border border-[#00E5FF]/40 text-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#0A0F1F] text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <span>{modDone > 0 ? 'Open Module' : 'Start Module'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Micro-lesson node dots */}
                  <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/10">
                    {mod.lessons.map((l) => {
                      const done = Boolean(completedLessons[l.id]);
                      return (
                        <Link
                          key={l.id}
                          to={`/module/${mod.id}?lesson=${l.id}`}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors ${
                            done
                              ? 'bg-[#39FF14]/15 border-[#39FF14]/45 text-[#39FF14]'
                              : 'bg-[#0A0F1F] border-white/10 text-slate-300 hover:border-[#00E5FF]/50'
                          }`}
                        >
                          {done && <CheckCircle2 className="w-3 h-3" />}
                          <span>
                            {l.order}. {l.title.split('(')[0].trim()}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Final Capstone CTF Card */}
            <div className="rounded-2xl bg-[#11182E] border border-[#39FF14]/40 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-[#39FF14]">Final Boss Challenge</div>
                <h3 className="font-display font-bold text-lg text-white mt-0.5">
                  Capstone Defense CTF
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Defend Network Nagar against simulated attack waves to unlock your Completion Certificate.
                </p>
              </div>
              <Link
                to="/ctf"
                className="px-5 py-2.5 rounded-xl bg-[#39FF14] text-[#0A0F1F] font-semibold text-xs flex items-center gap-2 hover:bg-[#65FF47] transition-colors"
              >
                <Flag className="w-4 h-4" />
                <span>Launch Capstone CTF</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Weak Topics & Badges */}
        <div className="lg:col-span-4 space-y-5">
          {/* Weak Topics Panel */}
          <div className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
              <h3 className="font-display font-semibold text-base text-white">
                Weak Topics & Revision
              </h3>
            </div>
            {weakItems.length === 0 ? (
              <p className="text-xs text-slate-400 leading-relaxed">
                Whenever you click "Samajh nahi aya?" on any animation, that topic saves here automatically for quick revision.
              </p>
            ) : (
              <div className="space-y-2">
                {weakItems.map(
                  (item) =>
                    item && (
                      <Link
                        key={item.lesson.id}
                        to={`/module/${item.module.id}?lesson=${item.lesson.id}`}
                        className="block p-3 rounded-xl bg-[#0A0F1F] border border-[#F59E0B]/35 hover:border-[#F59E0B] text-xs"
                      >
                        <div className="font-mono text-[#F59E0B]">
                          Module {item.module.number}
                        </div>
                        <div className="text-white font-medium mt-0.5">{item.lesson.title}</div>
                      </Link>
                    )
                )}
              </div>
            )}
          </div>

          {/* Badges Collection */}
          <div className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#00E5FF]" />
                <h3 className="font-display font-semibold text-base text-white">Badges</h3>
              </div>
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                {unlockedBadges.length}/{BADGES.length}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {BADGES.map((b) => {
                const earned = unlockedBadges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    title={b.description}
                    className={`p-2.5 rounded-xl border text-xs ${
                      earned
                        ? 'bg-[#0A0F1F] border-[#00E5FF]/50 text-white'
                        : 'bg-[#0A0F1F]/50 border-white/5 text-slate-500'
                    }`}
                  >
                    <div
                      className="font-semibold truncate"
                      style={earned ? { color: b.color } : undefined}
                    >
                      {b.title}
                    </div>
                    <div className="text-[10px] mt-0.5 truncate">
                      {earned ? 'Unlocked' : b.category === 'special' ? 'Special' : 'Module'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
