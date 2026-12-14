import React from 'react';
import { Scale, ShieldCheck, AlertTriangle } from 'lucide-react';

export const LegalEthicsPage: React.FC = () => {
  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <Scale className="w-6 h-6 text-[#39FF14]" />
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
          Legal & Ethical Hacking Charter
        </h1>
      </div>

      <div className="rounded-2xl bg-[#11182E] border border-[#39FF14]/40 p-5 space-y-2">
        <div className="text-xs font-mono text-[#39FF14]">Golden Rule (Roman Urdu)</div>
        <p className="text-sm text-white leading-relaxed">
          "Ye platform sirf educational aur ethical hacking ke liye hai. Kisi ki permission ke bagair kisi real network ya system par attack karna gair-qanooni (illegal) hai."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            title: '1. Written Permission First',
            body: 'Never run Nmap, Hydra, or vulnerability scanners against any website, school server, or neighbor Wi-Fi without explicit written authorization.',
          },
          {
            title: '2. Scope & Rules of Engagement',
            body: 'Professional pentesters sign Rules of Engagement defining exact in-scope IPs, testing hours, and forbidden destructive tests.',
          },
          {
            title: '3. Responsible Disclosure',
            body: 'If you ever spot an accidental vulnerability on a public service, report it privately to the owner or via an official Bug Bounty program instead of exploiting it.',
          },
          {
            title: '4. Cyber Crime Laws (PECA)',
            body: 'Under Pakistan PECA (Prevention of Electronic Crimes Act) and global cyber laws, unauthorized access carries severe legal penalties.',
          },
        ].map((card) => (
          <div key={card.title} className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-2">
            <h2 className="font-display font-semibold text-base text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00E5FF]" />
              <span>{card.title}</span>
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">{card.body}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#11182E] border border-[#F59E0B]/40 p-5 flex items-start gap-3 text-xs text-slate-200">
        <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          All labs inside NetHack Academy run 100% locally inside your browser using fictional targets (like <code className="text-[#00E5FF]">10.10.10.5</code>) with zero outbound network scanning or malicious payloads.
        </p>
      </div>
    </div>
  );
};
