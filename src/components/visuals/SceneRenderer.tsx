import React from 'react';
import { motion } from 'motion/react';
import {
  Laptop,
  Router,
  Shield,
  Server,
  Globe,
  Network,
  Home,
  Building2,
  DoorOpen,
  UserCheck,
  Skull,
  AlertTriangle,
} from 'lucide-react';
import { AnimationStep, LessonAnimationConfig } from '../../types/academy';
import { STORY_COLORS } from '../../data/colors';
import { PakitMascot } from './PakitMascot';

interface SceneRendererProps {
  config: LessonAnimationConfig;
  currentStep: AnimationStep;
  mode: 'analogy' | 'tech';
  isBroken: boolean;
  highlightFocus: boolean;
  reducedMotion: boolean;
  onPacketInspect: () => void;
}

const renderNodeIcon = (icon: string, color: string) => {
  const cls = 'w-5 h-5';
  switch (icon) {
    case 'pc':
    case 'device':
      return <Laptop className={cls} style={{ color }} />;
    case 'router':
      return <Router className={cls} style={{ color }} />;
    case 'switch':
    case 'hub':
      return <Network className={cls} style={{ color }} />;
    case 'firewall':
    case 'chowkidar':
      return <Shield className={cls} style={{ color }} />;
    case 'server':
    case 'dns':
      return <Server className={cls} style={{ color }} />;
    case 'cloud':
    case 'globe':
      return <Globe className={cls} style={{ color }} />;
    case 'house':
      return <Home className={cls} style={{ color }} />;
    case 'dak':
      return <Building2 className={cls} style={{ color }} />;
    case 'darwaza':
      return <DoorOpen className={cls} style={{ color }} />;
    case 'attacker':
      return <Skull className={cls} style={{ color: STORY_COLORS.danger }} />;
    default:
      return <UserCheck className={cls} style={{ color }} />;
  }
};

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  config,
  currentStep,
  mode,
  isBroken,
  highlightFocus,
  reducedMotion,
  onPacketInspect,
}) => {
  const nodes = mode === 'analogy' ? config.analogyNodes : config.techNodes;
  const pkt = currentStep.activePacket;

  const findNode = (id?: string) => {
    if (!id) return undefined;
    return (
      nodes.find((n) => n.id.toLowerCase() === id.toLowerCase()) ||
      nodes.find((n) => n.label.toLowerCase().includes(id.toLowerCase()))
    );
  };

  const fromNode = findNode(pkt?.from) ?? nodes[0];
  const toNode = findNode(pkt?.to) ?? nodes[nodes.length - 1];
  const brokenId = config.breakItEffect.brokenNodeId;

  // Special interactive visual overlays for rich conceptual scenes (bits, hex, globe, layers)
  const renderSceneBackdropOverlay = () => {
    if (config.sceneKind === 'bit-lamps') {
      const snippet = pkt?.bitsSnippet ?? '01000001';
      return (
        <div className="absolute top-3 left-3 right-3 flex justify-center gap-1.5 pointer-events-none">
          {snippet.replace(/\s+/g, '').slice(0, 8).split('').map((b, i) => (
            <div
              key={i}
              className={`w-7 h-9 rounded-md border flex flex-col items-center justify-center font-mono text-xs ${
                b === '1'
                  ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]'
                  : 'bg-[#0A0F1F]/80 border-white/15 text-slate-500'
              }`}
            >
              <span className="font-bold">{b}</span>
              <span className="text-[8px]">{Math.pow(2, 7 - i)}</span>
            </div>
          ))}
        </div>
      );
    }

    if (config.sceneKind === 'undersea-globe') {
      return (
        <svg viewBox="0 0 600 220" className="absolute inset-0 w-full h-full opacity-35 pointer-events-none">
          <ellipse cx="300" cy="110" rx="220" ry="88" fill="none" stroke="#00E5FF" strokeOpacity="0.35" strokeDasharray="6 4" />
          <path d="M 110 120 Q 220 40 330 105 T 495 110" fill="none" stroke="#2DD4BF" strokeWidth="2.5" strokeDasharray="5 5" />
          <path d="M 130 145 Q 270 190 460 130" fill="none" stroke="#8B5CF6" strokeWidth="2" />
          <circle cx="155" cy="120" r="4" fill="#39FF14" />
          <circle cx="330" cy="105" r="4" fill="#00E5FF" />
          <circle cx="470" cy="115" r="4" fill="#F59E0B" />
        </svg>
      );
    }

    if (config.sceneKind === 'cable-signal') {
      return (
        <svg viewBox="0 0 600 220" className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
          <path d="M 60 110 Q 110 70 160 110 T 260 110 T 360 110 T 460 110 T 540 110" fill="none" stroke="#00E5FF" strokeWidth="2" />
        </svg>
      );
    }

    return null;
  };

  return (
    <div className="relative w-full h-[270px] sm:h-[300px] rounded-xl bg-[#0A0F1F] border border-white/10 overflow-hidden select-none">
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(0,229,255,0.22) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      {renderSceneBackdropOverlay()}

      {/* Header label inside stage */}
      <div className="absolute top-2.5 left-3 z-10 flex items-center gap-2">
        <span className="text-[11px] font-mono text-slate-400">
          {mode === 'analogy' ? `Network Nagar · ${config.analogySceneTitle}` : 'Technical Network View'}
        </span>
      </div>

      {/* Double click tip */}
      <button
        type="button"
        onClick={onPacketInspect}
        className="absolute top-2 right-3 z-10 text-[11px] font-mono text-[#00E5FF] hover:text-white px-2 py-1 rounded bg-[#11182E]/90 border border-[#00E5FF]/30 transition-colors cursor-pointer"
      >
        Zoom to Bits
      </button>

      {/* SVG connections */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
        {nodes.slice(0, -1).map((node, idx) => {
          const next = nodes[idx + 1];
          const linkBroken = isBroken && (node.id === brokenId || next.id === brokenId);
          return (
            <line
              key={`${node.id}-${next.id}`}
              x1={node.x}
              y1={node.y}
              x2={next.x}
              y2={next.y}
              stroke={linkBroken ? STORY_COLORS.danger : '#334155'}
              strokeWidth={linkBroken ? 1.1 : 0.7}
              strokeDasharray={linkBroken ? '2 2' : '0'}
            />
          );
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node) => {
        const isFocused = !highlightFocus || !currentStep.focusNodeId || currentStep.focusNodeId === node.id;
        const isNodeBroken = isBroken && node.id === brokenId;
        const iconColor = isNodeBroken
          ? STORY_COLORS.danger
          : node.id === currentStep.focusNodeId
          ? STORY_COLORS.dataPacket
          : '#94A3B8';

        return (
          <motion.div
            key={node.id}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            animate={{
              opacity: isFocused ? 1 : 0.35,
              scale: node.id === currentStep.focusNodeId && !reducedMotion ? 1.06 : 1,
            }}
            transition={{ duration: 0.2 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
          >
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center border transition-colors ${
                isNodeBroken
                  ? 'bg-[#FF4D6A]/15 border-[#FF4D6A]'
                  : node.id === currentStep.focusNodeId
                  ? 'bg-[#17213D] border-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.22)]'
                  : 'bg-[#11182E] border-white/15'
              }`}
            >
              {isNodeBroken ? (
                <AlertTriangle className="w-5 h-5 text-[#FF4D6A]" />
              ) : (
                renderNodeIcon(node.icon, iconColor)
              )}
            </div>
            <span className="mt-1.5 text-[11px] font-mono font-semibold text-white bg-[#0A0F1F]/90 px-1.5 py-0.5 rounded border border-white/10 whitespace-nowrap">
              {node.label}
            </span>
            <span className="text-[10px] text-slate-400 whitespace-nowrap max-w-[100px] truncate">
              {'metaphor' in node ? node.metaphor : node.role}
            </span>
          </motion.div>
        );
      })}

      {/* Traveling Pakit Mascot */}
      {fromNode && toNode && (
        <motion.div
          key={`${currentStep.id}-${mode}-${isBroken ? 'broken' : 'ok'}`}
          initial={
            reducedMotion
              ? { left: `${(fromNode.x + toNode.x) / 2}%`, top: `${(fromNode.y + toNode.y) / 2 - 6}%` }
              : { left: `${fromNode.x}%`, top: `${fromNode.y - 6}%` }
          }
          animate={
            isBroken
              ? {
                  left: `${(fromNode.x + toNode.x) / 2}%`,
                  top: `${(fromNode.y + toNode.y) / 2 - 6}%`,
                }
              : {
                  left: `${toNode.x}%`,
                  top: `${toNode.y - 6}%`,
                }
          }
          transition={{ duration: reducedMotion ? 0.1 : 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
          onDoubleClick={onPacketInspect}
        >
          <PakitMascot
            size={38}
            mood={
              isBroken || pkt?.danger
                ? 'alert'
                : pkt?.encrypted
                ? 'encrypted'
                : 'happy'
            }
            label={isBroken ? 'DROPPED!' : pkt?.label ?? 'Pakit'}
            reducedMotion={reducedMotion}
            onClick={onPacketInspect}
          />
        </motion.div>
      )}

      {/* Break It Overlay Banner */}
      {isBroken && (
        <div className="absolute bottom-2.5 left-3 right-3 z-30 rounded-lg bg-[#FF4D6A]/15 border border-[#FF4D6A] px-3 py-2 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-[#FF4D6A] shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-semibold text-[#FF4D6A]">{config.breakItEffect.failureTitle}: </span>
            <span className="text-slate-100">{config.breakItEffect.failureRoman}</span>
          </div>
        </div>
      )}
    </div>
  );
};
