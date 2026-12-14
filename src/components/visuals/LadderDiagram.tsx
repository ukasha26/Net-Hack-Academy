import React from 'react';
import { motion } from 'motion/react';
import { AnimationStep } from '../../types/academy';
import { STORY_COLORS } from '../../data/colors';

interface LadderDiagramProps {
  actors: string[];
  steps: AnimationStep[];
  currentStepIndex: number;
  onSelectStep?: (idx: number) => void;
  reducedMotion?: boolean;
}

export const LadderDiagram: React.FC<LadderDiagramProps> = ({
  actors,
  steps,
  currentStepIndex,
  onSelectStep,
  reducedMotion = false,
}) => {
  const actorMap = new Map<string, number>();
  actors.forEach((a, i) => actorMap.set(a, i));
  const width = 460;
  const rowH = 42;
  const height = Math.max(140, 48 + steps.length * rowH);
  const colWidth = width / Math.max(1, actors.length);

  return (
    <div className="rounded-xl bg-[#0A0F1F] border border-white/10 p-3 overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[340px] h-auto">
        {actors.map((actor, idx) => {
          const x = colWidth * idx + colWidth / 2;
          return (
            <g key={actor}>
              <rect
                x={x - 42}
                y={6}
                width={84}
                height={24}
                rx={6}
                fill="#11182E"
                stroke="#00E5FF"
                strokeOpacity="0.45"
              />
              <text
                x={x}
                y={22}
                textAnchor="middle"
                fill="#E2E8F0"
                fontSize="10"
                fontFamily="JetBrains Mono"
                fontWeight="600"
              >
                {actor}
              </text>
              <line
                x1={x}
                y1={32}
                x2={x}
                y2={height - 10}
                stroke="#334155"
                strokeDasharray="4 4"
                strokeWidth="1.5"
              />
            </g>
          );
        })}

        {steps.map((step, sIdx) => {
          const y = 52 + sIdx * rowH;
          const isCurrent = sIdx === currentStepIndex;
          const isPast = sIdx < currentStepIndex;
          const pkt = step.activePacket;
          const fromIdx = pkt ? (actorMap.get(pkt.from) ?? 0) : 0;
          const toIdx = pkt ? (actorMap.get(pkt.to) ?? Math.min(1, actors.length - 1)) : Math.min(1, actors.length - 1);
          const x1 = colWidth * fromIdx + colWidth / 2;
          const x2 = colWidth * toIdx + colWidth / 2;
          const color = pkt?.danger
            ? STORY_COLORS.danger
            : pkt?.encrypted
            ? STORY_COLORS.encrypted
            : isCurrent
            ? STORY_COLORS.dataPacket
            : isPast
            ? STORY_COLORS.safe
            : '#475569';

          return (
            <g
              key={step.id}
              onClick={() => onSelectStep?.(sIdx)}
              className="cursor-pointer"
              opacity={sIdx > currentStepIndex ? 0.35 : 1}
            >
              <motion.line
                x1={x1}
                y1={y}
                x2={x2}
                y2={y + 8}
                stroke={color}
                strokeWidth={isCurrent ? 2.5 : 1.6}
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35 }}
              />
              <circle cx={x2} cy={y + 8} r={isCurrent ? 4 : 3} fill={color} />
              <rect
                x={(x1 + x2) / 2 - 58}
                y={y - 12}
                width={116}
                height={16}
                rx={4}
                fill="#11182E"
                stroke={isCurrent ? color : 'transparent'}
                strokeWidth="1"
              />
              <text
                x={(x1 + x2) / 2}
                y={y - 1}
                textAnchor="middle"
                fill={isCurrent ? '#FFFFFF' : '#CBD5E1'}
                fontSize="8.5"
                fontFamily="JetBrains Mono"
              >
                {pkt?.label ?? step.checkpoint}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
