import React, { useState } from 'react';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { MiniLoopAnim } from './MiniLoopAnim';
import { useAcademyStore } from '../../store/useAcademyStore';

interface TermTooltipProps {
  termKey: string;
  children?: React.ReactNode;
}

export const TermTooltip: React.FC<TermTooltipProps> = ({ termKey, children }) => {
  const [open, setOpen] = useState(false);
  const reducedMotion = useAcademyStore((s) => s.reducedMotionOverride);
  const term = GLOSSARY_TERMS.find(
    (g) =>
      g.id.toLowerCase() === termKey.toLowerCase() ||
      g.term.toLowerCase() === termKey.toLowerCase() ||
      g.aliases?.some((a) => a.toLowerCase() === termKey.toLowerCase())
  );

  if (!term) return <span>{children ?? termKey}</span>;

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="underline decoration-[#00E5FF] decoration-dotted underline-offset-4 text-[#00E5FF] hover:text-white focus-visible:outline-2 focus-visible:outline-[#00E5FF] rounded-xs cursor-pointer font-medium"
        aria-expanded={open}
      >
        {children ?? term.term}
      </button>

      {open && (
        <div
          role="tooltip"
          className="absolute z-50 left-0 bottom-full mb-2 w-72 sm:w-80 rounded-xl bg-[#11182E] border border-[#00E5FF]/40 p-3.5 shadow-2xl text-left"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-display font-semibold text-sm text-white">{term.term}</span>
            <span className="text-[11px] font-mono text-slate-400">{term.category}</span>
          </div>
          <MiniLoopAnim type={term.miniAnimType} reducedMotion={reducedMotion} />
          <p className="mt-2.5 text-xs text-slate-200 leading-relaxed">{term.romanUrdu}</p>
          <p className="mt-1 text-[11px] text-slate-400">Analogy: {term.analogy}</p>
        </div>
      )}
    </span>
  );
};

interface AnnotatedTextProps {
  text: string;
  terms: string[];
}

export const AnnotatedText: React.FC<AnnotatedTextProps> = ({ text, terms }) => {
  if (!terms.length) return <>{text}</>;
  const seen = new Set<string>();
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, idx) => {
        const lower = part.toLowerCase();
        const match = terms.find((t) => t.toLowerCase() === lower);
        if (match && !seen.has(lower)) {
          seen.add(lower);
          return (
            <TermTooltip key={idx} termKey={match}>
              {part}
            </TermTooltip>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};
