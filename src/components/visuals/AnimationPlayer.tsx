import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Repeat,
  HelpCircle,
  Columns2,
  ZapOff,
  Eye,
  Info,
} from 'lucide-react';
import { DepthLevel, LessonAnimationConfig } from '../../types/academy';
import { SceneRenderer } from './SceneRenderer';
import { LiveTable } from './LiveTable';
import { ZoomLens } from './ZoomLens';
import { LadderDiagram } from './LadderDiagram';
import { useAcademyStore } from '../../store/useAcademyStore';

interface AnimationPlayerProps {
  lessonId: string;
  config: LessonAnimationConfig;
  depthLevel: DepthLevel;
  onStepChange?: (stepIndex: number) => void;
}

const SPEEDS = [0.25, 0.5, 1, 1.5, 2];

export const AnimationPlayer: React.FC<AnimationPlayerProps> = ({
  lessonId,
  config,
  depthLevel,
  onStepChange,
}) => {
  const reducedMotion = useAcademyStore((s) => s.reducedMotionOverride);
  const markStruggled = useAcademyStore((s) => s.markStruggled);
  const theoryLang = useAcademyStore((s) => s.theoryLang);

  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(true);
  const [compareMode, setCompareMode] = useState(false);
  const [viewMode, setViewMode] = useState<'analogy' | 'tech'>(
    depthLevel === 'asaan' ? 'analogy' : 'tech'
  );
  const [focusMode, setFocusMode] = useState(true);
  const [isBroken, setIsBroken] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [explainOpen, setExplainOpen] = useState(false);
  const [samajhNotice, setSamajhNotice] = useState(false);

  const steps = config.steps;
  const currentStep = steps[stepIdx] ?? steps[0];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
    setIsBroken(false);
    setSamajhNotice(false);
    setViewMode(depthLevel === 'asaan' ? 'analogy' : 'tech');
  }, [lessonId, depthLevel]);

  useEffect(() => {
    onStepChange?.(stepIdx);
  }, [stepIdx, onStepChange]);

  useEffect(() => {
    if (!playing) return;
    const baseMs = reducedMotion ? 2600 : 1900;
    const intervalMs = Math.max(450, baseMs / speed);
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 < steps.length) return prev + 1;
        if (loop) return 0;
        setPlaying(false);
        return prev;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, speed, loop, steps.length, reducedMotion]);

  const handleSamajhNahiAya = () => {
    markStruggled(lessonId);
    setViewMode('analogy');
    setSpeed(0.5);
    setStepIdx(0);
    setIsBroken(false);
    setPlaying(true);
    setExplainOpen(true);
    setSamajhNotice(true);
  };

  const showLadder =
    config.sceneKind === 'tcp-handshake' ||
    config.sceneKind === 'dhcp-dora' ||
    config.sceneKind === 'dns-tree' ||
    config.sceneKind === 'http-tls' ||
    config.sceneKind === 'journey-click';

  const ladderActors = Array.from(
    new Set(
      steps.flatMap((s) => (s.activePacket ? [s.activePacket.from, s.activePacket.to] : []))
    )
  );

  return (
    <div className="rounded-2xl bg-[#11182E] border border-white/10 p-4 space-y-4">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0A0F1F] border border-white/10">
          <button
            type="button"
            onClick={() => {
              setCompareMode(false);
              setViewMode('analogy');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              !compareMode && viewMode === 'analogy'
                ? 'bg-[#00E5FF] text-[#0A0F1F] font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Network Nagar Analogy
          </button>
          <button
            type="button"
            onClick={() => {
              setCompareMode(false);
              setViewMode('tech');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              !compareMode && viewMode === 'tech'
                ? 'bg-[#00E5FF] text-[#0A0F1F] font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Real Technical View
          </button>
          <button
            type="button"
            onClick={() => setCompareMode((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              compareMode
                ? 'bg-[#8B5CF6] text-white font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Compare</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFocusMode((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs border transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              focusMode
                ? 'bg-[#00E5FF]/10 border-[#00E5FF]/40 text-[#00E5FF]'
                : 'bg-[#0A0F1F] border-white/10 text-slate-300'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Focus</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIsBroken((v) => !v);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              isBroken
                ? 'bg-[#FF4D6A] border-[#FF4D6A] text-white'
                : 'bg-[#FF4D6A]/10 border-[#FF4D6A]/40 text-[#FF4D6A] hover:bg-[#FF4D6A]/20'
            }`}
          >
            <ZapOff className="w-3.5 h-3.5" />
            <span>{isBroken ? 'Fix System' : config.breakItEffect.buttonLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleSamajhNahiAya}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] hover:bg-[#F59E0B]/25 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Samajh nahi aya?</span>
          </button>
        </div>
      </div>

      {samajhNotice && (
        <div className="rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/40 px-3.5 py-2 text-xs text-amber-200">
          Slowed down to 0.5x in Network Nagar Analogy mode with extra explanation open — aur ye topic aapke Revision ke liye save ho gaya hai.
        </div>
      )}

      {/* Stage + Optional Live Table / Ladder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className={currentStep.tableUpdate ? 'lg:col-span-7 space-y-3' : 'lg:col-span-12 space-y-3'}>
          {compareMode ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <SceneRenderer
                config={config}
                currentStep={currentStep}
                mode="analogy"
                isBroken={isBroken}
                highlightFocus={focusMode}
                reducedMotion={reducedMotion}
                onPacketInspect={() => setZoomOpen(true)}
              />
              <SceneRenderer
                config={config}
                currentStep={currentStep}
                mode="tech"
                isBroken={isBroken}
                highlightFocus={focusMode}
                reducedMotion={reducedMotion}
                onPacketInspect={() => setZoomOpen(true)}
              />
            </div>
          ) : (
            <SceneRenderer
              config={config}
              currentStep={currentStep}
              mode={viewMode}
              isBroken={isBroken}
              highlightFocus={focusMode}
              reducedMotion={reducedMotion}
              onPacketInspect={() => setZoomOpen(true)}
            />
          )}

          {showLadder && ladderActors.length >= 2 && (
            <LadderDiagram
              actors={ladderActors}
              steps={steps}
              currentStepIndex={stepIdx}
              onSelectStep={(idx) => {
                setPlaying(false);
                setStepIdx(idx);
              }}
              reducedMotion={reducedMotion}
            />
          )}
        </div>

        {currentStep.tableUpdate && (
          <div className="lg:col-span-5">
            <LiveTable
              title={currentStep.tableUpdate.title}
              headers={currentStep.tableUpdate.headers}
              rows={currentStep.tableUpdate.rows}
            />
          </div>
        )}
      </div>

      {/* Live Caption Bar + Explain This Step */}
      <div className="rounded-xl bg-[#0A0F1F] border border-white/10 p-3.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#00E5FF]">
            <span className="tabular-nums">
              Step {stepIdx + 1}/{steps.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-white font-semibold">{currentStep.checkpoint}</span>
          </div>
          <button
            type="button"
            onClick={() => setExplainOpen((v) => !v)}
            className="text-xs font-medium text-[#00E5FF] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <Info className="w-3.5 h-3.5" />
            <span>{explainOpen ? 'Hide explanation' : 'Explain this step'}</span>
          </button>
        </div>

        {depthLevel === 'asaan' && currentStep.asaanCaption ? (
          <p className="text-sm text-slate-100 leading-relaxed">{currentStep.asaanCaption}</p>
        ) : (
          <div className="space-y-1">
            {(theoryLang === 'roman' || theoryLang === 'both') && (
              <p className="text-sm text-slate-100 leading-relaxed">{currentStep.captionRoman}</p>
            )}
            {(theoryLang === 'english' || theoryLang === 'both') && (
              <p className="text-xs text-slate-400 leading-relaxed">{currentStep.captionEnglish}</p>
            )}
          </div>
        )}

        {explainOpen && (
          <div className="mt-2 pt-2.5 border-t border-white/10 text-xs text-slate-300 space-y-1">
            <div className="font-semibold text-[#39FF14]">{currentStep.explainTitle}</div>
            <p className="leading-relaxed">{currentStep.explainBody}</p>
          </div>
        )}
      </div>

      {/* Playback Controls + Checkpoint Scrubber */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.max(0, i - 1));
            }}
            disabled={stepIdx === 0}
            className="p-2 rounded-lg bg-[#0A0F1F] border border-white/10 text-slate-200 hover:border-[#00E5FF]/50 disabled:opacity-40 cursor-pointer"
            aria-label="Step Back"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-4 py-2 rounded-lg bg-[#00E5FF] text-[#0A0F1F] font-semibold text-xs flex items-center gap-1.5 hover:bg-[#33ECFF] transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(steps.length - 1, i + 1));
            }}
            disabled={stepIdx >= steps.length - 1}
            className="p-2 rounded-lg bg-[#0A0F1F] border border-white/10 text-slate-200 hover:border-[#00E5FF]/50 disabled:opacity-40 cursor-pointer"
            aria-label="Step Forward"
          >
            <SkipForward className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIsBroken(false);
              setStepIdx(0);
            }}
            className="p-2 rounded-lg bg-[#0A0F1F] border border-white/10 text-slate-200 hover:border-[#00E5FF]/50 cursor-pointer"
            aria-label="Restart"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Named Checkpoints */}
        <div className="flex flex-wrap items-center gap-1.5 flex-1 justify-center">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(idx);
              }}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                idx === stepIdx
                  ? 'bg-[#00E5FF]/20 border border-[#00E5FF] text-[#00E5FF]'
                  : 'bg-[#0A0F1F] border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {idx + 1}. {s.checkpoint}
            </button>
          ))}
        </div>

        {/* Speed & Loop */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center rounded-lg bg-[#0A0F1F] border border-white/10 p-0.5">
            {SPEEDS.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpeed(sp)}
                className={`px-2 py-1 text-[11px] font-mono rounded transition-colors cursor-pointer ${
                  speed === sp
                    ? 'bg-white/15 text-[#00E5FF] font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setLoop((l) => !l)}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              loop
                ? 'bg-[#39FF14]/15 border-[#39FF14]/40 text-[#39FF14]'
                : 'bg-[#0A0F1F] border-white/10 text-slate-400'
            }`}
            aria-label="Toggle Loop"
            title="Loop playback"
          >
            <Repeat className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Deep Dive / Zoom to Bits Modal */}
      <ZoomLens
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        layers={config.deepDiveData.headerLayers}
        formulaNote={config.deepDiveData.formulaNote}
      />
    </div>
  );
};
