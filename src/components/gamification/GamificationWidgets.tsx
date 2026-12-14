import React from 'react';
import { motion } from 'motion/react';
import { Award, X, Sparkles } from 'lucide-react';
import { useAcademyStore } from '../../store/useAcademyStore';
import { getLevelForXp, LEVELS } from '../../data/colors';
import { BADGES } from '../../data/badges';

export const ConfettiBurst: React.FC<{ active: boolean }> = ({ active }) => {
  const reducedMotion = useAcademyStore((s) => s.reducedMotionOverride);
  if (!active || reducedMotion) return null;

  const pieces = Array.from({ length: 18 }, (_, i) => i);
  const colors = ['#00E5FF', '#39FF14', '#8B5CF6', '#F59E0B', '#FF4D6A'];

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => {
        const left = 15 + ((p * 47) % 70);
        const color = colors[p % colors.length];
        return (
          <motion.div
            key={p}
            initial={{ y: '40vh', x: `${left}vw`, opacity: 1, scale: 1, rotate: 0 }}
            animate={{
              y: ['40vh', '10vh', '85vh'],
              x: [`${left}vw`, `${left + (p % 2 === 0 ? 8 : -8)}vw`],
              opacity: [1, 1, 0],
              rotate: p * 45,
            }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="absolute w-2.5 h-2.5 rounded-xs"
            style={{ backgroundColor: color }}
          />
        );
      })}
    </div>
  );
};

export const XPBar: React.FC = () => {
  const xp = useAcademyStore((s) => s.xp);
  const streak = useAcademyStore((s) => s.streak);
  const level = getLevelForXp(xp);
  const nextLevel = LEVELS[Math.min(LEVELS.length - 1, level.index + 1)];
  const span = Math.max(1, nextLevel.minXp - level.minXp);
  const pct =
    level.index === LEVELS.length - 1
      ? 100
      : Math.min(100, Math.round(((xp - level.minXp) / span) * 100));

  return (
    <div className="rounded-xl bg-[#11182E] border border-white/10 p-3.5 space-y-2">
      <div className="flex items-center justify-between text-xs">
        <div className="font-display font-semibold text-white">{level.name}</div>
        <div className="font-mono text-slate-300 tabular-nums">
          {xp} XP · {streak} day streak
        </div>
      </div>
      <div className="h-2 w-full rounded-full bg-[#0A0F1F] overflow-hidden border border-white/5">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: level.color }}
        />
      </div>
    </div>
  );
};

export const BadgeModal: React.FC = () => {
  const pendingBadgeId = useAcademyStore((s) => s.pendingBadgeModal);
  const pendingLevelUp = useAcademyStore((s) => s.pendingLevelUp);
  const dismissBadge = useAcademyStore((s) => s.dismissBadgeModal);
  const dismissLevel = useAcademyStore((s) => s.dismissLevelUp);

  const badge = BADGES.find((b) => b.id === pendingBadgeId);

  if (!badge && !pendingLevelUp) return null;

  return (
    <>
      <ConfettiBurst active={true} />
      <div
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
      >
        <div className="w-full max-w-md rounded-2xl bg-[#11182E] border border-[#00E5FF]/50 p-6 text-center space-y-4 shadow-2xl">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                dismissBadge();
                dismissLevel();
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#00E5FF]/15 border border-[#00E5FF]/50 flex items-center justify-center">
            {pendingLevelUp ? (
              <Sparkles className="w-8 h-8 text-[#39FF14]" />
            ) : (
              <Award className="w-8 h-8" style={{ color: badge?.color ?? '#00E5FF' }} />
            )}
          </div>

          {pendingLevelUp && (
            <div>
              <div className="text-xs font-mono text-[#39FF14]">Level Up Achieved</div>
              <h3 className="font-display font-bold text-2xl text-white mt-1">
                {pendingLevelUp}
              </h3>
            </div>
          )}

          {badge && (
            <div>
              <div className="text-xs font-mono text-[#00E5FF]">Badge Unlocked</div>
              <h3 className="font-display font-bold text-xl text-white mt-1">{badge.title}</h3>
              <p className="text-xs text-slate-300 mt-2">{badge.description}</p>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              dismissBadge();
              dismissLevel();
            }}
            className="w-full py-2.5 rounded-xl bg-[#00E5FF] text-[#0A0F1F] font-semibold text-sm hover:bg-[#33ECFF] transition-colors cursor-pointer"
          >
            Continue Learning
          </button>
        </div>
      </div>
    </>
  );
};
