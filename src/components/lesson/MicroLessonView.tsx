import React, { useState } from 'react';
import {
  Sparkles,
  Home,
  ArrowLeftRight,
  Search,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  BookmarkCheck,
  ChevronRight,
} from 'lucide-react';
import { AcademyModule, MicroLesson } from '../../types/academy';
import { useAcademyStore } from '../../store/useAcademyStore';
import { AnimationPlayer } from '../visuals/AnimationPlayer';
import { TheoryCard } from './TheoryCard';
import { LabContainer } from './LabContainer';
import { QuizCard } from './QuizCard';
import { ZoomLens } from '../visuals/ZoomLens';
import { PakitMascot } from '../visuals/PakitMascot';

interface MicroLessonViewProps {
  module: AcademyModule;
  lesson: MicroLesson;
  onNextLesson?: () => void;
  hasNextLesson: boolean;
}

export const MicroLessonView: React.FC<MicroLessonViewProps> = ({
  module,
  lesson,
  onNextLesson,
  hasNextLesson,
}) => {
  const depthLevel = useAcademyStore((s) => s.depthLevel);
  const setDepthLevel = useAcademyStore((s) => s.setDepthLevel);
  const theoryLang = useAcademyStore((s) => s.theoryLang);
  const completedLessons = useAcademyStore((s) => s.completedLessons);
  const completeLesson = useAcademyStore((s) => s.completeLesson);
  const addXp = useAcademyStore((s) => s.addXp);
  const reducedMotion = useAcademyStore((s) => s.reducedMotionOverride);

  const [zoomInlineOpen, setZoomInlineOpen] = useState(false);
  const [labDone, setLabDone] = useState(false);
  const [quizDone, setQuizDone] = useState(false);

  const isDone = Boolean(completedLessons[lesson.id]);

  const handleFinishLesson = () => {
    completeLesson(
      lesson.id,
      module.id,
      lesson.xpReward,
      {
        id: `rev-${lesson.id}`,
        lessonId: lesson.id,
        moduleId: module.id,
        title: lesson.title,
        frontAnim: lesson.animation.sceneKind,
        backSummary: lesson.recap.summaryLines,
        cheatCode: lesson.recap.cheatSheetCode,
      },
      module.lessons.map((l) => l.id),
      module.badgeId
    );
  };

  return (
    <div className="space-y-6">
      {/* Lesson Header + Depth Level Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="text-xs font-mono text-[#00E5FF]">
            Module {module.number} · Lesson {lesson.order} · {lesson.durationMin} min · +{lesson.xpReward} XP
          </div>
          <h2 className="font-display font-bold text-2xl text-white mt-1">{lesson.title}</h2>
          <p className="text-sm text-slate-300 mt-0.5">{lesson.subtitleRoman}</p>
        </div>

        {/* Depth Level Selector */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#11182E] border border-white/10 self-start">
          {(
            [
              { id: 'asaan', label: 'Asaan (Age 10)' },
              { id: 'normal', label: 'Normal' },
              { id: 'deep', label: 'Deep Dive' },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDepthLevel(d.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                depthLevel === d.id
                  ? 'bg-[#00E5FF] text-[#0A0F1F] font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Step 1: Hook */}
      <div className="rounded-2xl bg-[#11182E] border border-[#00E5FF]/30 p-5 flex items-start gap-4">
        <PakitMascot size={46} mood="thinking" reducedMotion={reducedMotion} />
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#00E5FF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Step 1 · Real-Life Hook</span>
          </div>
          <p className="text-base font-display font-semibold text-white">
            {lesson.hook.questionRoman}
          </p>
          {theoryLang !== 'roman' && (
            <p className="text-xs text-slate-400">{lesson.hook.questionEnglish}</p>
          )}
          <p className="text-xs text-slate-300 pt-1">{lesson.hook.scenario}</p>
        </div>
      </div>

      {/* Step 2 & 4: Real-Life Analogy Scene + Side-by-side Mapping */}
      <div className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Home className="w-4 h-4 text-[#F59E0B]" />
          <h3 className="font-display font-semibold text-base text-white">
            Step 2 · Network Nagar Analogy: {lesson.analogy.metaphorTitle}
          </h3>
        </div>
        <div className="space-y-1 text-sm">
          {(theoryLang === 'roman' || theoryLang === 'both') && (
            <p className="text-slate-100">{lesson.analogy.metaphorRoman}</p>
          )}
          {(theoryLang === 'english' || theoryLang === 'both') && (
            <p className="text-xs text-slate-400">{lesson.analogy.metaphorEnglish}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
          {lesson.analogy.mappingPairs.map((pair) => (
            <div
              key={pair.analogyTerm}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#0A0F1F] border border-white/10 text-xs"
            >
              <span className="text-[#F59E0B] font-medium">{pair.analogyTerm}</span>
              <ArrowLeftRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="text-[#00E5FF] font-mono font-semibold text-right">
                {pair.techTerm}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Step 3 & 7: Interactive Concept Animation + Break It + Live State Tables */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold text-base text-white">
            Step 3 · Interactive Concept Animation & Break It Lab
          </h3>
          <button
            type="button"
            onClick={() => setZoomInlineOpen(true)}
            className="text-xs font-mono text-[#00E5FF] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Andar se dekho (Zoom-In)</span>
          </button>
        </div>
        <AnimationPlayer
          lessonId={lesson.id}
          config={lesson.animation}
          depthLevel={depthLevel}
        />
      </div>

      {/* Short Theory Card (10% concise Roman Urdu / English) */}
      <TheoryCard
        romanUrdu={lesson.theory.romanUrdu}
        english={lesson.theory.english}
        keyTerms={lesson.theory.keyTerms}
      />

      {/* Step 5: Deep Dive Inline Preview when depthLevel === 'deep' */}
      {depthLevel === 'deep' && (
        <div className="rounded-2xl bg-[#11182E] border border-[#8B5CF6]/40 p-5 space-y-3">
          <div className="text-xs font-mono text-[#8B5CF6]">
            Deep Dive Mode · Bit-Level & Header Breakdown
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {lesson.animation.deepDiveData.headerLayers.map((layer) => (
              <div
                key={layer.name}
                className="rounded-xl bg-[#0A0F1F] border border-white/10 p-3 space-y-2"
              >
                <div className="text-xs font-mono font-semibold text-[#00E5FF]">{layer.name}</div>
                {layer.fields.map((f) => (
                  <div key={f.label} className="text-[11px] font-mono flex justify-between gap-2">
                    <span className="text-slate-400">{f.label}: {f.value}</span>
                    <span className="text-[#39FF14]">{f.hex}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          {lesson.animation.deepDiveData.formulaNote && (
            <div className="text-xs font-mono text-slate-300">
              {lesson.animation.deepDiveData.formulaNote}
            </div>
          )}
        </div>
      )}

      {/* Step 6: Try It Yourself Interactive Lab */}
      <LabContainer
        kind={lesson.lab.kind}
        title={lesson.lab.title}
        instructionRoman={lesson.lab.instructionRoman}
        instructionEnglish={lesson.lab.instructionEnglish}
        onComplete={() => {
          setLabDone(true);
          addXp(25);
        }}
      />

      {/* Step 8: Hacker Mindset Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#11182E] border border-[#FF4D6A]/35 p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#FF4D6A]">
            <ShieldAlert className="w-4 h-4" />
            <span>Attacker isko kaise dekhta hai</span>
          </div>
          <p className="text-sm text-slate-100 leading-relaxed">
            {lesson.hackerMindset.attackerRoman}
          </p>
          {theoryLang !== 'roman' && (
            <p className="text-xs text-slate-400">{lesson.hackerMindset.attackerEnglish}</p>
          )}
        </div>

        <div className="rounded-2xl bg-[#11182E] border border-[#39FF14]/35 p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF14]">
            <ShieldCheck className="w-4 h-4" />
            <span>Defender isko kaise bachata hai</span>
          </div>
          <p className="text-sm text-slate-100 leading-relaxed">
            {lesson.hackerMindset.defenderRoman}
          </p>
          {theoryLang !== 'roman' && (
            <p className="text-xs text-slate-400">{lesson.hackerMindset.defenderEnglish}</p>
          )}
        </div>
      </div>

      {/* Step 9: Quick Check */}
      <QuizCard
        questions={lesson.quickChecks}
        onAllCorrect={() => {
          setQuizDone(true);
          addXp(20);
        }}
      />

      {/* Step 10: Recap Card + Complete & Save to Revision Deck */}
      <div className="rounded-2xl bg-[#11182E] border border-[#00E5FF]/40 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="w-4 h-4 text-[#00E5FF]" />
            <h3 className="font-display font-semibold text-base text-white">
              Recap Card · {lesson.recap.cheatSheetTitle}
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Auto-saves to Revision Deck
          </span>
        </div>

        <ul className="space-y-1.5 text-sm text-slate-200 list-disc list-inside">
          {lesson.recap.summaryLines.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>

        <pre className="p-3 rounded-xl bg-[#0A0F1F] border border-white/10 text-xs font-mono text-[#39FF14] overflow-x-auto">
          {lesson.recap.cheatSheetCode}
        </pre>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="text-xs font-mono text-slate-400">
            Lab: {labDone ? 'Done' : 'Optional'} · Check: {quizDone ? 'Passed' : 'Ready'}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleFinishLesson}
              className={`px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                isDone
                  ? 'bg-[#39FF14]/20 border border-[#39FF14] text-[#39FF14]'
                  : 'bg-[#39FF14] text-[#0A0F1F] hover:bg-[#65FF47]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isDone ? 'Completed & Saved' : 'Complete Lesson (+XP)'}</span>
            </button>

            {hasNextLesson && onNextLesson && (
              <button
                type="button"
                onClick={() => {
                  if (!isDone) handleFinishLesson();
                  onNextLesson();
                }}
                className="px-4 py-2.5 rounded-xl bg-[#00E5FF] text-[#0A0F1F] font-semibold text-sm flex items-center gap-1.5 hover:bg-[#33ECFF] transition-colors cursor-pointer"
              >
                <span>Next Lesson</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <ZoomLens
        open={zoomInlineOpen}
        onClose={() => setZoomInlineOpen(false)}
        layers={lesson.animation.deepDiveData.headerLayers}
        formulaNote={lesson.animation.deepDiveData.formulaNote}
      />
    </div>
  );
};
