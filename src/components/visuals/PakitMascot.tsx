import React from 'react';
import { motion } from 'motion/react';
import { STORY_COLORS } from '../../data/colors';

interface PakitMascotProps {
  mood?: 'happy' | 'encrypted' | 'alert' | 'safe' | 'thinking';
  size?: number;
  label?: string;
  reducedMotion?: boolean;
  onClick?: () => void;
}

export const PakitMascot: React.FC<PakitMascotProps> = ({
  mood = 'happy',
  size = 44,
  label,
  reducedMotion = false,
  onClick,
}) => {
  const color =
    mood === 'encrypted'
      ? STORY_COLORS.encrypted
      : mood === 'alert'
      ? STORY_COLORS.danger
      : mood === 'safe'
      ? STORY_COLORS.safe
      : STORY_COLORS.dataPacket;

  return (
    <motion.div
      onClick={onClick}
      className={`inline-flex flex-col items-center select-none ${onClick ? 'cursor-pointer' : ''}`}
      animate={reducedMotion ? undefined : { y: [0, -3, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      title="Pakit — Your Packet Guide (Double-click in animations to inspect bits)"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Pakit packet mascot"
      >
        {/* Outer parcel glow */}
        <rect
          x="8"
          y="14"
          width="48"
          height="38"
          rx="10"
          fill="#0F172A"
          stroke={color}
          strokeWidth="2.8"
        />
        {/* Header stripe */}
        <path
          d="M9 22 C9 17 13 15 18 15 H46 C51 15 55 17 55 22 V25 H9 Z"
          fill={color}
          fillOpacity="0.22"
        />
        {/* Antenna / delivery tag */}
        <line x1="32" y1="6" x2="32" y2="14" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="32" cy="6" r="3" fill={color} />
        {/* Eyes */}
        {mood === 'alert' ? (
          <>
            <path d="M21 31 L27 35 M27 31 L21 35" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M37 31 L43 35 M43 31 L37 35" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="24" cy="33" r="3.2" fill={color} />
            <circle cx="40" cy="33" r="3.2" fill={color} />
          </>
        )}
        {/* Mouth */}
        {mood === 'alert' ? (
          <path d="M25 43 Q32 39 39 43" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        ) : mood === 'thinking' ? (
          <line x1="27" y1="42" x2="37" y2="42" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        ) : (
          <path d="M25 40 Q32 46 39 40" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        )}
        {/* Lock badge if encrypted */}
        {mood === 'encrypted' && (
          <g transform="translate(43, 38)">
            <rect x="0" y="5" width="12" height="10" rx="2" fill="#8B5CF6" />
            <path d="M3 5 V3 A3 3 0 0 1 9 3 V5" stroke="#E2E8F0" strokeWidth="1.8" fill="none" />
          </g>
        )}
      </svg>
      {label && (
        <span className="mt-1 text-[11px] font-mono text-slate-300 bg-[#11182E]/90 px-1.5 py-0.5 rounded border border-white/10 whitespace-nowrap">
          {label}
        </span>
      )}
    </motion.div>
  );
};
