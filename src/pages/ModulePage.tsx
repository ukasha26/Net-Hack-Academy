import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  BookOpen,
  FileText,
  Lightbulb,
  Briefcase,
  ArrowRight,
  ChevronLeft,
} from 'lucide-react';
import { getModuleById } from '../data/modules';
import { GLOSSARY_TERMS } from '../data/glossary';
import { useAcademyStore } from '../store/useAcademyStore';
import { MicroLessonView } from '../components/lesson/MicroLessonView';

export const ModulePage: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const mod = getModuleById(moduleId ?? 'mod-00');

  const completedLessons = useAcademyStore((s) => s.completedLessons);
  const notes = useAcademyStore((s) => s.notes);
  const saveNote = useAcademyStore((s) => s.saveNote);
  const setLastVisitedLesson = useAcademyStore((s) => s.setLastVisitedLesson);

  const [rightTab, setRightTab] = useState<'notes' | 'glossary' | 'hints'>('notes');
  const [glossaryFilter, setGlossaryFilter] = useState('');

  const requestedLessonId = searchParams.get('lesson');
  const activeLesson =
    mod?.lessons.find((l) => l.id === requestedLessonId) ?? mod?.lessons[0];

  useEffect(() => {
    if (mod && activeLesson) {
      setLastVisitedLesson(mod.id, activeLesson.id);
    }
  }, [mod, activeLesson, setLastVisitedLesson]);

  if (!mod || !activeLesson) {
    return (
      <div className="rounded-2xl bg-[#11182E] border border-white/10 p-8 text-center space-y-3">
        <p className="text-slate-300">Module not found.</p>
        <Link to="/dashboard" className="text-sm text-[#00E5FF] hover:underline">
          Return to Learning Path
        </Link>
      </div>
    );
  }

  const activeIdx = mod.lessons.findIndex((l) => l.id === activeLesson.id);
  const nextLesson = mod.lessons[activeIdx + 1];
  const filteredGlossary = GLOSSARY_TERMS.filter(
    (g) =>
      g.term.toLowerCase().includes(glossaryFilter.toLowerCase()) ||
      g.romanUrdu.toLowerCase().includes(glossaryFilter.toLowerCase())
  ).slice(0, 8);

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb + Concept Map */}
      <div className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/dashboard"
            className="text-xs font-medium text-slate-400 hover:text-white flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Learning Path</span>
          </Link>
          <span className="text-xs font-mono text-[#00E5FF]">
            Module {mod.number} · {mod.title}
          </span>
        </div>

        {/* Clickable Concept Map */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-mono text-slate-400 mr-1">Concept Map:</span>
          {mod.conceptMap.map((edge, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                const target = mod.lessons[Math.min(idx, mod.lessons.length - 1)];
                if (target) setSearchParams({ lesson: target.id });
              }}
              className="px-3 py-1.5 rounded-lg bg-[#0A0F1F] border border-white/10 hover:border-[#00E5FF]/50 text-xs font-mono text-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <span className="text-[#00E5FF]">{edge.from}</span>
              <span className="text-slate-500">→ {edge.label} →</span>
              <span className="text-[#39FF14]">{edge.to}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3-Zone Module Layout: Left Lessons | Center Stage | Right Notes/Glossary/Hints */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Micro-Lesson List */}
        <aside className="xl:col-span-3 rounded-2xl bg-[#11182E] border border-white/10 p-4 space-y-2">
          <div className="text-xs font-mono text-slate-400 px-1 pb-1">
            Micro-Lessons ({mod.lessons.length})
          </div>
          {mod.lessons.map((l) => {
            const active = l.id === activeLesson.id;
            const done = Boolean(completedLessons[l.id]);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setSearchParams({ lesson: l.id })}
                className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs transition-colors flex items-start gap-2 cursor-pointer ${
                  active
                    ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-white'
                    : 'bg-[#0A0F1F] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    done ? 'text-[#39FF14]' : 'text-slate-600'
                  }`}
                />
                <div className="min-w-0">
                  <div className="font-medium truncate">
                    {l.order}. {l.title}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                    {l.durationMin}m · +{l.xpReward} XP
                  </div>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Center: Active Micro-Lesson + Cyber Journey Link */}
        <div className="xl:col-span-6 space-y-6">
          <MicroLessonView
            module={mod}
            lesson={activeLesson}
            hasNextLesson={Boolean(nextLesson)}
            onNextLesson={() => {
              if (nextLesson) setSearchParams({ lesson: nextLesson.id });
            }}
          />

          {/* End of Module Cyber Journey Link Card */}
          <div className="rounded-2xl bg-[#11182E] border border-[#8B5CF6]/40 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#8B5CF6]">
              <Briefcase className="w-4 h-4" />
              <span>Cyber Journey Link · Career Bridge</span>
            </div>
            <p className="text-sm text-slate-200">{mod.cyberBridge.realWorldUse}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#0A0F1F] border border-white/10">
                <div className="text-slate-400 mb-1">Job Roles</div>
                <div className="text-white font-medium">{mod.cyberBridge.jobRoles.join(' · ')}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0F1F] border border-white/10">
                <div className="text-slate-400 mb-1">Certification Objectives</div>
                <div className="text-[#00E5FF] font-mono">{mod.cyberBridge.certifications.join(' · ')}</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <span className="text-slate-400">{mod.cyberBridge.nextStepNote}</span>
              <Link to="/roadmap" className="text-[#00E5FF] hover:underline flex items-center gap-1">
                <span>View Full Career Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Notes / Glossary / Hints Panel */}
        <aside className="xl:col-span-3 rounded-2xl bg-[#11182E] border border-white/10 p-4 space-y-4">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0A0F1F] border border-white/10">
            {[
              { id: 'notes', label: 'Notes', Icon: FileText },
              { id: 'glossary', label: 'Glossary', Icon: BookOpen },
              { id: 'hints', label: 'Hints', Icon: Lightbulb },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setRightTab(t.id as 'notes' | 'glossary' | 'hints')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1 cursor-pointer ${
                  rightTab === t.id
                    ? 'bg-[#00E5FF] text-[#0A0F1F] font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <t.Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          {rightTab === 'notes' && (
            <div className="space-y-2">
              <div className="text-xs text-slate-400">
                Lesson Notes (Markdown supported · auto-saved)
              </div>
              <textarea
                rows={10}
                value={notes[activeLesson.id] ?? ''}
                onChange={(e) => saveNote(activeLesson.id, e.target.value)}
                placeholder={`# ${activeLesson.title}\nWrite your own takeaways or commands...`}
                className="w-full p-3 rounded-xl bg-[#0A0F1F] border border-white/15 text-xs font-mono text-slate-200 focus:outline-none focus:border-[#00E5FF]"
              />
            </div>
          )}

          {rightTab === 'glossary' && (
            <div className="space-y-3">
              <input
                value={glossaryFilter}
                onChange={(e) => setGlossaryFilter(e.target.value)}
                placeholder="Search any term..."
                className="w-full px-3 py-2 rounded-lg bg-[#0A0F1F] border border-white/15 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              />
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredGlossary.map((g) => (
                  <div key={g.id} className="p-2.5 rounded-xl bg-[#0A0F1F] border border-white/10 text-xs space-y-1">
                    <div className="font-semibold text-[#00E5FF]">{g.term}</div>
                    <div className="text-slate-200">{g.romanUrdu}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {rightTab === 'hints' && (
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#0A0F1F] border border-white/10 space-y-1">
                <div className="font-semibold text-[#F59E0B]">Animation Tip</div>
                <p className="text-slate-300">
                  Double-click Pakit or click "Zoom to Bits" to inspect exact header fields and binary/hex values.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#0A0F1F] border border-white/10 space-y-1">
                <div className="font-semibold text-[#39FF14]">Analogy Trick</div>
                <p className="text-slate-300">{activeLesson.analogy.metaphorRoman}</p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
