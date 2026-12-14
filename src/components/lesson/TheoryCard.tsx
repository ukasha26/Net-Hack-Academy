import React from 'react';
import { BookOpen } from 'lucide-react';
import { useAcademyStore } from '../../store/useAcademyStore';
import { AnnotatedText } from '../visuals/TermTooltip';

interface TheoryCardProps {
  romanUrdu: string[];
  english: string[];
  keyTerms: string[];
}

export const TheoryCard: React.FC<TheoryCardProps> = ({ romanUrdu, english, keyTerms }) => {
  const theoryLang = useAcademyStore((s) => s.theoryLang);
  const setTheoryLang = useAcademyStore((s) => s.setTheoryLang);

  return (
    <section className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#00E5FF]" />
          <h3 className="font-display font-semibold text-sm text-white">
            Core Concept Theory
          </h3>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0A0F1F] border border-white/10">
          {(['roman', 'english', 'both'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setTheoryLang(lang)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                theoryLang === lang
                  ? 'bg-[#00E5FF] text-[#0A0F1F] font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {lang === 'roman' ? 'Roman Urdu' : lang === 'english' ? 'English' : 'Both'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 text-sm leading-relaxed">
        {(theoryLang === 'roman' || theoryLang === 'both') && (
          <div className="space-y-1.5 text-slate-100">
            {romanUrdu.slice(0, 5).map((line, i) => (
              <p key={i}>
                <AnnotatedText text={line} terms={keyTerms} />
              </p>
            ))}
          </div>
        )}

        {(theoryLang === 'english' || theoryLang === 'both') && (
          <div className={`space-y-1.5 ${theoryLang === 'both' ? 'pt-2 border-t border-white/10 text-slate-300 text-xs' : 'text-slate-200'}`}>
            {english.slice(0, 5).map((line, i) => (
              <p key={i}>
                <AnnotatedText text={line} terms={keyTerms} />
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
