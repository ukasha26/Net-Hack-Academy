import React from 'react';
import { motion } from 'motion/react';
import { GlossaryTerm } from '../../types/academy';
import { STORY_COLORS } from '../../data/colors';

interface MiniLoopAnimProps {
  type: GlossaryTerm['miniAnimType'];
  reducedMotion?: boolean;
}

export const MiniLoopAnim: React.FC<MiniLoopAnimProps> = ({ type, reducedMotion = false }) => {
  const dur = reducedMotion ? 0 : 2.6;

  return (
    <div className="w-full h-24 rounded-lg bg-[#0A0F1F] border border-white/10 flex items-center justify-center overflow-hidden relative px-3">
      {type === 'bit-flip' && (
        <div className="flex items-center gap-3 font-mono">
          {[0, 1, 0, 1].map((base, idx) => (
            <motion.div
              key={idx}
              animate={
                reducedMotion
                  ? undefined
                  : {
                      backgroundColor: idx % 2 === 0 ? ['#11182E', '#00E5FF', '#11182E'] : ['#00E5FF', '#11182E', '#00E5FF'],
                      color: idx % 2 === 0 ? ['#94A3B8', '#0A0F1F', '#94A3B8'] : ['#0A0F1F', '#94A3B8', '#0A0F1F'],
                    }
              }
              transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.25 }}
              className="w-8 h-10 rounded-md border border-[#00E5FF]/40 flex items-center justify-center font-bold text-sm"
            >
              {base}
            </motion.div>
          ))}
        </div>
      )}

      {type === 'packet-move' && (
        <svg viewBox="0 0 220 70" className="w-full h-full">
          <rect x="12" y="20" width="34" height="30" rx="5" fill="#17213D" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="29" y="39" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="JetBrains Mono">PC-A</text>
          <line x1="48" y1="35" x2="172" y2="35" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="174" y="20" width="34" height="30" rx="5" fill="#17213D" stroke="#39FF14" strokeWidth="1.5" />
          <text x="191" y="39" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="JetBrains Mono">PC-B</text>
          <motion.g
            animate={reducedMotion ? { x: 60 } : { x: [0, 108, 0] }}
            transition={{ duration: dur || 0.1, repeat: reducedMotion ? 0 : Infinity, ease: 'easeInOut' }}
          >
            <rect x="48" y="24" width="22" height="22" rx="4" fill={STORY_COLORS.dataPacket} />
            <text x="59" y="38" textAnchor="middle" fill="#0A0F1F" fontSize="8" fontWeight="bold" fontFamily="JetBrains Mono">PKT</text>
          </motion.g>
        </svg>
      )}

      {type === 'mac-tag' && (
        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="px-2.5 py-1.5 rounded bg-[#17213D] border border-[#60A5FA]/40 text-[#60A5FA]">NIC</div>
          <motion.div
            animate={reducedMotion ? undefined : { scale: [1, 1.07, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="px-2.5 py-1.5 rounded bg-[#00E5FF]/15 border border-[#00E5FF]/50 text-[#00E5FF]"
          >
            AA:BB:CC:11:22:33
          </motion.div>
        </div>
      )}

      {type === 'ip-house' && (
        <div className="flex items-center gap-2 font-mono text-xs">
          <div className="px-2 py-1 rounded bg-[#2DD4BF]/15 border border-[#2DD4BF]/40 text-[#2DD4BF]">192.168</div>
          <span className="text-slate-500">.</span>
          <motion.div
            animate={reducedMotion ? undefined : { opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="px-2 py-1 rounded bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[#00E5FF]"
          >
            1.25
          </motion.div>
        </div>
      )}

      {type === 'port-door' && (
        <div className="flex items-center gap-2.5 font-mono text-[11px]">
          {[
            { p: ':80', label: 'HTTP', color: '#00E5FF' },
            { p: ':443', label: 'HTTPS', color: '#39FF14' },
            { p: ':22', label: 'SSH', color: '#F59E0B' },
          ].map((door, i) => (
            <motion.div
              key={door.p}
              animate={reducedMotion ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              className="px-2 py-1.5 rounded border bg-[#11182E] text-center"
              style={{ borderColor: door.color }}
            >
              <div style={{ color: door.color }} className="font-bold">{door.p}</div>
              <div className="text-[9px] text-slate-400">{door.label}</div>
            </motion.div>
          ))}
        </div>
      )}

      {type === 'handshake' && (
        <svg viewBox="0 0 220 72" className="w-full h-full">
          <line x1="30" y1="8" x2="30" y2="64" stroke="#60A5FA" strokeWidth="2" />
          <line x1="190" y1="8" x2="190" y2="64" stroke="#39FF14" strokeWidth="2" />
          <motion.line
            x1="32" y1="20" x2="188" y2="30"
            stroke="#00E5FF" strokeWidth="2"
            animate={reducedMotion ? undefined : { pathLength: [0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <text x="110" y="18" textAnchor="middle" fill="#00E5FF" fontSize="8" fontFamily="JetBrains Mono">SYN →</text>
          <text x="110" y="42" textAnchor="middle" fill="#8B5CF6" fontSize="8" fontFamily="JetBrains Mono">← SYN-ACK</text>
          <text x="110" y="60" textAnchor="middle" fill="#39FF14" fontSize="8" fontFamily="JetBrains Mono">ACK →</text>
        </svg>
      )}

      {type === 'firewall-guard' && (
        <div className="flex items-center gap-3 w-full justify-center font-mono text-[10px]">
          <motion.span
            animate={reducedMotion ? undefined : { x: [0, 14, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="px-2 py-1 rounded bg-[#FF4D6A]/20 border border-[#FF4D6A] text-[#FF4D6A]"
          >
            Port 23
          </motion.span>
          <div className="h-14 w-1.5 rounded bg-[#F59E0B]" />
          <span className="px-2 py-1 rounded bg-[#39FF14]/15 border border-[#39FF14]/50 text-[#39FF14]">
            BLOCKED
          </span>
        </div>
      )}

      {type === 'dns-lookup' && (
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-slate-300">google.com</span>
          <motion.span
            animate={reducedMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="text-[#00E5FF]"
          >
            →
          </motion.span>
          <span className="px-2 py-1 rounded bg-[#2DD4BF]/15 border border-[#2DD4BF]/40 text-[#2DD4BF]">
            142.250.183.14
          </span>
        </div>
      )}

      {type === 'encryption-lock' && (
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-slate-300">"Salam"</span>
          <span className="text-[#8B5CF6]">→</span>
          <motion.span
            animate={reducedMotion ? undefined : { scale: [1, 1.06, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="px-2 py-1 rounded bg-[#8B5CF6]/20 border border-[#8B5CF6] text-[#C4B5FD]"
          >
            9f#A8!xQ
          </motion.span>
        </div>
      )}

      {type === 'subnet-slice' && (
        <div className="flex items-center font-mono text-xs">
          <div className="px-2.5 py-1.5 rounded-l bg-[#2DD4BF]/20 border border-[#2DD4BF] text-[#2DD4BF]">192.168.1</div>
          <motion.div
            animate={reducedMotion ? undefined : { opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-1 h-9 bg-[#F59E0B]"
          />
          <div className="px-2.5 py-1.5 rounded-r bg-[#00E5FF]/15 border border-[#00E5FF] text-[#00E5FF]">.42</div>
        </div>
      )}

      {type === 'router-chowk' && (
        <div className="flex items-center gap-3 font-mono text-[10px]">
          <span className="px-2 py-1 rounded bg-[#17213D] text-slate-300">LAN</span>
          <motion.div
            animate={reducedMotion ? undefined : { rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="w-9 h-9 rounded-full border-2 border-[#00E5FF] flex items-center justify-center text-[#00E5FF] font-bold"
          >
            RTR
          </motion.div>
          <span className="px-2 py-1 rounded bg-[#17213D] text-[#39FF14]">WAN</span>
        </div>
      )}

      {type === 'arp-shout' && (
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <motion.div
            animate={reducedMotion ? undefined : { scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="px-2 py-1 rounded bg-[#F59E0B]/20 border border-[#F59E0B] text-[#F59E0B]"
          >
            Who has 10.0.0.5?
          </motion.div>
          <span className="text-[#00E5FF]">→ MAC!</span>
        </div>
      )}

      {type === 'ddos-rain' && (
        <div className="flex items-center gap-2 font-mono text-[10px]">
          {[0, 1, 2].map((n) => (
            <motion.span
              key={n}
              animate={reducedMotion ? undefined : { y: [-8, 8], opacity: [0, 1, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: n * 0.3 }}
              className="px-1.5 py-0.5 rounded bg-[#FF4D6A]/25 text-[#FF4D6A]"
            >
              SYN
            </motion.span>
          ))}
          <span className="px-2 py-1 rounded bg-[#17213D] border border-[#FF4D6A] text-slate-200">Server 99%</span>
        </div>
      )}

      {type === 'tunnel-vpn' && (
        <div className="flex items-center font-mono text-[10px]">
          <div className="px-3 py-2 rounded-full border-2 border-[#8B5CF6] bg-[#8B5CF6]/15 flex items-center gap-2">
            <motion.span
              animate={reducedMotion ? undefined : { x: [-6, 6, -6] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="px-2 py-0.5 rounded bg-[#00E5FF] text-[#0A0F1F] font-bold"
            >
              Encrypted Pakit
            </motion.span>
          </div>
        </div>
      )}
    </div>
  );
};
