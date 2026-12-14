import React, { useState } from 'react';
import { RotateCw, CheckCircle2, RefreshCw } from 'lucide-react';
import { useAcademyStore } from '../store/useAcademyStore';
import { MiniLoopAnim } from '../components/visuals/MiniLoopAnim';
import { GLOSSARY_TERMS } from '../data/glossary';

export const RevisionDeckPage: React.FC = () => {
  const deck = useAcademyStore((s) => s.revisionDeck);
  const reviewRevisionCard = useAcademyStore((s) => s.reviewRevisionCard);
  const reducedMotion = useAcademyStore((s) => s.reducedMotionOverride);

  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);

  const mapSceneToMiniAnim = (scene: string) => {
    if (scene.includes('bit') || scene.includes('hex') || scene.includes('ascii')) return 'bit-flip' as const;
    if (scene.includes('subnet') || scene.includes('vlan')) return 'subnet-slice' as const;
    if (scene.includes('dhcp') || scene.includes('nat')) return 'ip-house' as const;
    if (scene.includes('dns')) return 'dns-lookup' as const;
    if (scene.includes('tcp')) return 'handshake' as const;
    if (scene.includes('http')) return 'encryption-lock' as const;
    if (scene.includes('firewall') || scene.includes('defense')) return 'firewall-guard' as const;
    if (scene.includes('vpn')) return 'tunnel-vpn' as const;
    if (scene.includes('mitm')) return 'arp-shout' as const;
    if (scene.includes('ddos')) return 'ddos-rain' as const;
    if (scene.includes('routing') || scene.includes('hub')) return 'router-chowk' as const;
    return 'packet-move' as const;
  };

  // Combine auto-saved lesson cards with starter glossary flashcards so deck is immediately rich
  const combinedCards =
    deck.length > 0
      ? deck.map((c) => ({
          id: c.id,
          title: c.title,
          anim: mapSceneToMiniAnim(c.frontAnim),
          summary: c.backSummary,
          code: c.cheatCode,
          box: c.easeBox,
          isUserSaved: true,
        }))
      : GLOSSARY_TERMS.slice(0, 6).map((g) => ({
          id: `starter-${g.id}`,
          title: g.term,
          anim: g.miniAnimType,
          summary: [g.romanUrdu, g.english, `Analogy: ${g.analogy}`],
          code: `${g.term} (${g.category})`,
          box: 1,
          isUserSaved: false,
        }));

  const current = combinedCards[idx % combinedCards.length];

  const handleGrade = (knewIt: boolean) => {
    if (current.isUserSaved) {
      reviewRevisionCard(current.id, knewIt);
    }
    setFlipped(false);
    setIdx((i) => (i + 1) % combinedCards.length);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Revision Deck</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Spaced-repetition animated flashcards. Completed lessons auto-save here!
          </p>
        </div>
        <span className="text-xs font-mono text-[#00E5FF] tabular-nums">
          Card {(idx % combinedCards.length) + 1}/{combinedCards.length} · Box {current.box}
        </span>
      </div>

      <div
        onClick={() => setFlipped((f) => !f)}
        className="rounded-2xl bg-[#11182E] border border-[#00E5FF]/40 p-6 min-h-[280px] flex flex-col justify-between cursor-pointer hover:border-[#00E5FF] transition-colors"
      >
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>{flipped ? 'Back · Explanation' : 'Front · Visual Cue'}</span>
          <span className="flex items-center gap-1 text-[#00E5FF]">
            <RotateCw className="w-3.5 h-3.5" />
            <span>Click card to flip</span>
          </span>
        </div>

        {!flipped ? (
          <div className="space-y-4 my-6">
            <MiniLoopAnim type={current.anim} reducedMotion={reducedMotion} />
            <h2 className="font-display font-bold text-xl text-center text-white">
              {current.title}
            </h2>
          </div>
        ) : (
          <div className="space-y-3 my-4">
            <h3 className="font-display font-semibold text-lg text-[#00E5FF]">{current.title}</h3>
            <ul className="space-y-1.5 text-sm text-slate-200 list-disc list-inside">
              {current.summary.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
            <pre className="p-3 rounded-xl bg-[#0A0F1F] border border-white/10 text-xs font-mono text-[#39FF14] overflow-x-auto">
              {current.code}
            </pre>
          </div>
        )}

        <div className="text-[11px] font-mono text-slate-500 text-center">
          {current.isUserSaved ? 'Saved from completed lesson' : 'Starter Deck Card'}
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => handleGrade(false)}
          className="px-5 py-2.5 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Need More Practice</span>
        </button>
        <button
          type="button"
          onClick={() => handleGrade(true)}
          className="px-5 py-2.5 rounded-xl bg-[#39FF14] text-[#0A0F1F] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Got It! (Next Card)</span>
        </button>
      </div>
    </div>
  );
};
