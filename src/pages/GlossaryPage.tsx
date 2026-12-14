import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { MiniLoopAnim } from '../components/visuals/MiniLoopAnim';
import { useAcademyStore } from '../store/useAcademyStore';

const CATEGORIES = ['All', 'Foundations', 'Addressing', 'Protocols', 'Devices', 'Security', 'Tools'] as const;

export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const reducedMotion = useAcademyStore((s) => s.reducedMotionOverride);

  const filtered = GLOSSARY_TERMS.filter((t) => {
    const matchesCat = category === 'All' || t.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      t.term.toLowerCase().includes(q) ||
      t.romanUrdu.toLowerCase().includes(q) ||
      t.english.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Glossary & Visual Cheat Sheets</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Every single term includes a looping micro-animation, Roman Urdu one-liner, and Network Nagar analogy.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term (e.g. MAC, CIDR, ARP, VPN, Nmap)..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#11182E] border border-white/15 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
          />
        </div>

        <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-[#11182E] border border-white/10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                category === cat
                  ? 'bg-[#00E5FF] text-[#0A0F1F] font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((term) => (
          <div
            key={term.id}
            className="rounded-2xl bg-[#11182E] border border-white/10 p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-base text-white">{term.term}</h2>
              <span className="text-[11px] font-mono text-slate-400">{term.category}</span>
            </div>
            <MiniLoopAnim type={term.miniAnimType} reducedMotion={reducedMotion} />
            <p className="text-xs text-slate-100 leading-relaxed">{term.romanUrdu}</p>
            <p className="text-[11px] text-slate-400">{term.english}</p>
            <div className="pt-2 border-t border-white/10 text-[11px] text-[#F59E0B]">
              Analogy: {term.analogy}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
