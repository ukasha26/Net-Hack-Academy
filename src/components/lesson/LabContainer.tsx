import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Play,
  Sliders,
  Terminal,
  ShieldCheck,
  AlertTriangle,
  Wifi,
  RefreshCw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { LabKind } from '../../types/academy';
import { useAcademyStore } from '../../store/useAcademyStore';

interface LabContainerProps {
  kind: LabKind;
  title: string;
  instructionRoman: string;
  instructionEnglish: string;
  onComplete: () => void;
}

export const LabContainer: React.FC<LabContainerProps> = ({
  kind,
  title,
  instructionRoman,
  instructionEnglish,
  onComplete,
}) => {
  const theoryLang = useAcademyStore((s) => s.theoryLang);
  const unlockBadge = useAcademyStore((s) => s.unlockBadge);
  const [completed, setCompleted] = useState(false);

  const markSolved = (specialBadge?: string) => {
    if (!completed) {
      setCompleted(true);
      onComplete();
      if (specialBadge) unlockBadge(specialBadge);
    }
  };

  return (
    <section className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#39FF14]" />
          <h3 className="font-display font-semibold text-base text-white">
            Try It Yourself · {title}
          </h3>
        </div>
        {completed && (
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#39FF14]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Lab Completed</span>
          </span>
        )}
      </div>

      <div className="text-xs space-y-1">
        {(theoryLang === 'roman' || theoryLang === 'both') && (
          <p className="text-slate-200">{instructionRoman}</p>
        )}
        {(theoryLang === 'english' || theoryLang === 'both') && (
          <p className="text-slate-400">{instructionEnglish}</p>
        )}
      </div>

      <div className="rounded-xl bg-[#0A0F1F] border border-white/10 p-4">
        {(kind === 'bit-flipper' || kind === 'hex-decoder' || kind === 'ascii-encoder') && (
          <BitHexAsciiLab kind={kind} onSolve={() => markSolved()} />
        )}
        {kind === 'terminal-basics' && <TerminalMiniLab onSolve={() => markSolved()} />}
        {(kind === 'osi-matcher' || kind === 'header-builder' || kind === 'troubleshoot-layer') && (
          <OsiHeaderLab kind={kind} onSolve={() => markSolved()} />
        )}
        {(kind === 'switch-mac-lab' || kind === 'topology-builder' || kind === 'routing-editor') && (
          <NetworkBuildLab kind={kind} onSolve={() => markSolved()} />
        )}
        {(kind === 'subnet-calculator' || kind === 'ip-assigner') && (
          <SubnetLab kind={kind} onSolve={() => markSolved('special-subnet-master')} />
        )}
        {(kind === 'tcp-udp-race' || kind === 'port-map' || kind === 'port-scanner' || kind === 'http-builder') && (
          <TransportPortLab kind={kind} onSolve={() => markSolved()} />
        )}
        {kind === 'firewall-builder' && (
          <FirewallRuleLab onSolve={() => markSolved('special-firewall-guardian')} />
        )}
        {kind === 'wifi-signal' && <WifiSignalLab onSolve={() => markSolved()} />}
        {kind === 'mitm-spotter' && (
          <MitmSpotterLab onSolve={() => markSolved('special-mitm-spotter')} />
        )}
        {kind === 'ddos-mitigator' && <DdosMitigatorLab onSolve={() => markSolved()} />}
        {(kind === 'osint-recon' || kind === 'wireshark-filter' || kind === 'soc-triage') && (
          <AnalystInvestigationLab kind={kind} onSolve={() => markSolved()} />
        )}
      </div>
    </section>
  );
};

/* 1. Bit Flipper / Hex / ASCII Lab */
const BitHexAsciiLab: React.FC<{ kind: LabKind; onSolve: () => void }> = ({ kind, onSolve }) => {
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]);
  const [textInput, setTextInput] = useState('HI');
  const decimal = bits.reduce((acc, b, i) => acc + b * Math.pow(2, 7 - i), 0);
  const hex = decimal.toString(16).toUpperCase().padStart(2, '0');
  const asciiChar = decimal >= 32 && decimal <= 126 ? String.fromCharCode(decimal) : '·';

  const target = kind === 'hex-decoder' ? 0x4b : 65; // 'K' or 'A' (or 42)
  const challengeTarget = kind === 'bit-flipper' ? 42 : kind === 'hex-decoder' ? 75 : 65;

  const toggleBit = (idx: number) => {
    const next = [...bits];
    next[idx] = next[idx] === 1 ? 0 : 1;
    setBits(next);
    const val = next.reduce((acc, b, i) => acc + b * Math.pow(2, 7 - i), 0);
    if (val === challengeTarget) onSolve();
  };

  if (kind === 'ascii-encoder') {
    const chars = textInput.slice(0, 5).split('');
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs font-mono text-slate-300" htmlFor="ascii-input">
            Type Text (max 5 chars):
          </label>
          <input
            id="ascii-input"
            value={textInput}
            onChange={(e) => {
              setTextInput(e.target.value);
              if (e.target.value.trim().length >= 3) onSolve();
            }}
            className="px-3 py-1.5 rounded-lg bg-[#11182E] border border-[#00E5FF]/40 text-sm font-mono text-white focus:outline-none focus:border-[#00E5FF]"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {chars.map((c, idx) => {
            const code = c.charCodeAt(0);
            const bin = code.toString(2).padStart(8, '0');
            return (
              <div key={idx} className="p-3 rounded-lg bg-[#11182E] border border-white/10 font-mono text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-[#00E5FF] font-bold text-sm">'{c}'</span>
                  <span className="text-slate-400">ASCII {code}</span>
                </div>
                <div className="text-[#39FF14]">{bin}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-[#00E5FF]">
          Mission: Flip the bit lamps to make{' '}
          {kind === 'hex-decoder' ? `Hex 4B (Decimal ${target})` : `Decimal ${challengeTarget}`}
        </span>
        <span className="text-slate-300 tabular-nums">
          Decimal: <strong className="text-white">{decimal}</strong> · Hex:{' '}
          <strong className="text-[#8B5CF6]">0x{hex}</strong> · ASCII:{' '}
          <strong className="text-[#39FF14]">{asciiChar}</strong>
        </span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {bits.map((b, i) => (
          <button
            key={i}
            type="button"
            onClick={() => toggleBit(i)}
            className={`py-3 rounded-xl border font-mono transition-colors cursor-pointer flex flex-col items-center ${
              b === 1
                ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]'
                : 'bg-[#11182E] border-white/15 text-slate-400 hover:border-white/35'
            }`}
          >
            <span className="text-lg font-bold">{b}</span>
            <span className="text-[10px] mt-0.5">{Math.pow(2, 7 - i)}</span>
          </button>
        ))}
      </div>

      {decimal === challengeTarget && (
        <div className="text-xs font-mono text-[#39FF14]">
          Target matched! {decimal} = 0x{hex} = {bits.join('')}
        </div>
      )}
    </div>
  );
};

/* 2. Terminal Basics Mini Lab */
const TerminalMiniLab: React.FC<{ onSolve: () => void }> = ({ onSolve }) => {
  const [cmd, setCmd] = useState('');
  const [ran, setRan] = useState<string[]>([]);
  const [log, setLog] = useState<string[]>([
    'student@nethack-range:~$ # Try: pwd, ls, cat readme.txt, mkdir lab1',
  ]);

  const runCmd = (input: string) => {
    const clean = input.trim();
    if (!clean) return;
    let out = '';
    if (clean === 'pwd') out = '/home/student';
    else if (clean === 'ls') out = 'notes.txt  packets/  readme.txt';
    else if (clean === 'cat readme.txt') out = 'Welcome to Network Nagar Cyber Range!';
    else if (clean.startsWith('mkdir ')) out = `Created directory '${clean.slice(6)}'`;
    else if (clean === 'whoami') out = 'student (ethical-learner)';
    else out = `Simulated output for '${clean}'. Try: pwd, ls, cat readme.txt, mkdir lab1`;

    setLog((prev) => [...prev, `student@nethack-range:~$ ${clean}`, out]);
    const nextRan = Array.from(new Set([...ran, clean.split(' ')[0]]));
    setRan(nextRan);
    setCmd('');
    if (nextRan.length >= 2) onSolve();
  };

  return (
    <div className="space-y-3 font-mono text-xs">
      <div className="flex flex-wrap gap-1.5">
        {['pwd', 'ls', 'cat readme.txt', 'mkdir lab1'].map((quick) => (
          <button
            key={quick}
            type="button"
            onClick={() => runCmd(quick)}
            className="px-2.5 py-1 rounded bg-[#11182E] border border-[#00E5FF]/30 text-[#00E5FF] hover:bg-[#00E5FF]/15 cursor-pointer"
          >
            {quick}
          </button>
        ))}
      </div>
      <div className="rounded-lg bg-black/50 border border-white/10 p-3 h-36 overflow-y-auto space-y-1 text-slate-200">
        {log.map((line, i) => (
          <div key={i} className={line.startsWith('student@') ? 'text-[#39FF14]' : 'text-slate-300'}>
            {line}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCmd(cmd);
        }}
        className="flex gap-2"
      >
        <input
          value={cmd}
          onChange={(e) => setCmd(e.target.value)}
          placeholder="Type a Linux command..."
          className="flex-1 px-3 py-2 rounded-lg bg-[#11182E] border border-white/15 text-white focus:outline-none focus:border-[#00E5FF]"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-[#00E5FF] text-[#0A0F1F] font-semibold cursor-pointer"
        >
          Run
        </button>
      </form>
    </div>
  );
};

/* 3. OSI / Header Builder / Troubleshoot Layer Lab */
const OsiHeaderLab: React.FC<{ kind: LabKind; onSolve: () => void }> = ({ kind, onSolve }) => {
  const [selectedLayer, setSelectedLayer] = useState<string>('');
  const [headerOrder, setHeaderOrder] = useState<string[]>([]);

  if (kind === 'header-builder') {
    const expected = ['Ethernet (L2)', 'IP (L3)', 'TCP (L4)', 'HTTP Payload (L7)'];
    const options = ['TCP (L4)', 'HTTP Payload (L7)', 'Ethernet (L2)', 'IP (L3)'];
    const addPart = (part: string) => {
      if (headerOrder.includes(part)) return;
      const next = [...headerOrder, part];
      setHeaderOrder(next);
      if (next.length === 4 && next.every((v, i) => v === expected[i])) {
        onSolve();
      }
    };
    const isCorrect =
      headerOrder.length === 4 && headerOrder.every((v, i) => v === expected[i]);

    return (
      <div className="space-y-3 text-xs">
        <div className="text-slate-300">
          Click layers from OUTERMOST wire wrapper to INNERMOST message (L2 → L3 → L4 → L7):
        </div>
        <div className="flex flex-wrap gap-2">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => addPart(opt)}
              disabled={headerOrder.includes(opt)}
              className="px-3 py-1.5 rounded-lg bg-[#11182E] border border-[#00E5FF]/40 text-[#00E5FF] disabled:opacity-35 cursor-pointer font-mono"
            >
              + {opt}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setHeaderOrder([])}
            className="px-3 py-1.5 rounded-lg bg-[#11182E] border border-white/15 text-slate-300 cursor-pointer"
          >
            Reset
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2 min-h-[42px] p-2.5 rounded-lg bg-[#11182E] border border-white/10">
          {headerOrder.length === 0 ? (
            <span className="text-slate-500 font-mono">Packet envelope empty...</span>
          ) : (
            headerOrder.map((h, i) => (
              <span
                key={h}
                className="px-2.5 py-1 rounded font-mono bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-white"
              >
                {i + 1}. {h}
              </span>
            ))
          )}
        </div>
        {headerOrder.length === 4 && (
          <div className={`font-mono ${isCorrect ? 'text-[#39FF14]' : 'text-[#FF4D6A]'}`}>
            {isCorrect
              ? 'Perfect encapsulation! Ethernet wraps IP, IP wraps TCP, TCP carries HTTP.'
              : 'Order galat hai — wire par sab se bahar Ethernet (L2) hota hai. Reset karke try karein.'}
          </div>
        )}
      </div>
    );
  }

  const scenarios =
    kind === 'troubleshoot-layer'
      ? [
          { id: 'L1', label: 'Layer 1 (Physical)', hint: 'Cable unplugged — link light OFF' },
          { id: 'L3', label: 'Layer 3 (Network)', hint: 'Wrong IP / Missing Default Gateway' },
          { id: 'L7', label: 'Layer 7 (Application)', hint: 'Browser URL typo / HTTP 404' },
        ]
      : [
          { id: 'L1', label: 'Physical (Bits & Cables)', hint: 'Copper / Fiber / Wi-Fi waves' },
          { id: 'L2', label: 'Data Link (MAC & Switch)', hint: 'Frames inside same Mohalla' },
          { id: 'L3', label: 'Network (IP & Router)', hint: 'Routing between cities' },
          { id: 'L4', label: 'Transport (TCP/UDP & Ports)', hint: 'Reliable courier & doors' },
        ];

  const correctId = kind === 'troubleshoot-layer' ? 'L1' : 'L3';

  return (
    <div className="space-y-3 text-xs">
      <div className="text-[#00E5FF] font-mono">
        {kind === 'troubleshoot-layer'
          ? 'PC shows "No Link Light" and 0 signals on wire. Which OSI layer broke?'
          : 'Which OSI layer handles IP addresses and routing between different networks?'}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setSelectedLayer(s.id);
              if (s.id === correctId) onSolve();
            }}
            className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
              selectedLayer === s.id
                ? s.id === correctId
                  ? 'bg-[#39FF14]/15 border-[#39FF14] text-white'
                  : 'bg-[#FF4D6A]/15 border-[#FF4D6A] text-white'
                : 'bg-[#11182E] border-white/10 text-slate-200 hover:border-white/25'
            }`}
          >
            <div className="font-semibold">{s.label}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">{s.hint}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

/* 4. Switch MAC / Topology / Routing Lab */
const NetworkBuildLab: React.FC<{ kind: LabKind; onSolve: () => void }> = ({ kind, onSolve }) => {
  const [links, setLinks] = useState<number>(3);
  const [learned, setLearned] = useState<string[]>([]);
  const [routeTarget, setRouteTarget] = useState('10.0.2.0/24');

  if (kind === 'topology-builder') {
    const cost = links * 20;
    const reliability = Math.min(99, 35 + links * 12);
    return (
      <div className="space-y-4 text-xs">
        <div className="flex items-center justify-between font-mono">
          <label htmlFor="topo-links" className="text-slate-200">
            Redundant Links Added: <strong className="text-[#00E5FF]">{links}</strong>
          </label>
          <span className="text-slate-300 tabular-nums">
            Cost: ${cost} · Reliability: <strong className="text-[#39FF14]">{reliability}%</strong>
          </span>
        </div>
        <input
          id="topo-links"
          type="range"
          min={1}
          max={6}
          value={links}
          onChange={(e) => {
            const val = Number(e.target.value);
            setLinks(val);
            if (val >= 5) onSolve();
          }}
          className="w-full accent-[#00E5FF]"
        />
        <div className="text-slate-400">
          Slide to 5+ links to reach 95%+ Mesh fault-tolerance and watch reliability rise with cost.
        </div>
      </div>
    );
  }

  if (kind === 'routing-editor') {
    return (
      <div className="space-y-3 text-xs font-mono">
        <div className="text-slate-300">
          Packet Destination: <span className="text-[#00E5FF]">10.0.2.45</span> — Choose matching next-hop route:
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {['192.168.1.0/24 → eth0', '10.0.2.0/24 → eth1', '172.16.0.0/16 → eth2'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRouteTarget(r);
                if (r.startsWith('10.0.2.0/24')) onSolve();
              }}
              className={`p-2.5 rounded-lg border text-left cursor-pointer ${
                routeTarget === r
                  ? r.startsWith('10.0.2.0/24')
                    ? 'bg-[#39FF14]/15 border-[#39FF14] text-[#39FF14]'
                    : 'bg-[#FF4D6A]/15 border-[#FF4D6A] text-[#FF4D6A]'
                  : 'bg-[#11182E] border-white/10 text-slate-300'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Switch MAC table learning lab
  const sendFrame = (pc: string, mac: string, port: string) => {
    const entry = `${port} | ${pc} (${mac})`;
    if (!learned.includes(entry)) {
      const next = [...learned, entry];
      setLearned(next);
      if (next.length >= 3) onSolve();
    }
  };

  return (
    <div className="space-y-3 text-xs font-mono">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => sendFrame('PC-A', 'AA:11:22:33:44:01', 'Port 1')}
          className="px-3 py-1.5 rounded-lg bg-[#11182E] border border-[#00E5FF]/40 text-[#00E5FF] cursor-pointer"
        >
          Send Frame from PC-A
        </button>
        <button
          type="button"
          onClick={() => sendFrame('PC-B', 'BB:11:22:33:44:02', 'Port 2')}
          className="px-3 py-1.5 rounded-lg bg-[#11182E] border border-[#00E5FF]/40 text-[#00E5FF] cursor-pointer"
        >
          Send Frame from PC-B
        </button>
        <button
          type="button"
          onClick={() => sendFrame('PC-C', 'CC:11:22:33:44:03', 'Port 3')}
          className="px-3 py-1.5 rounded-lg bg-[#11182E] border border-[#00E5FF]/40 text-[#00E5FF] cursor-pointer"
        >
          Send Frame from PC-C
        </button>
      </div>
      <div className="rounded-lg bg-[#11182E] border border-white/10 p-3 space-y-1">
        <div className="text-slate-400">Live Switch MAC Table ({learned.length}/3 learned):</div>
        {learned.length === 0 ? (
          <div className="text-slate-500">Empty — click each PC to watch Switch learn its MAC!</div>
        ) : (
          learned.map((e) => (
            <div key={e} className="text-[#39FF14]">
              {e}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

/* 5. Subnet Calculator & IP Assigner Lab */
const SubnetLab: React.FC<{ kind: LabKind; onSolve: () => void }> = ({ kind, onSolve }) => {
  const [cidr, setCidr] = useState(24);
  const [selectedIp, setSelectedIp] = useState('');

  if (kind === 'ip-assigner') {
    const opts = ['192.168.10.25', '192.168.10.255', '10.0.0.5', '192.168.10.0'];
    return (
      <div className="space-y-3 text-xs font-mono">
        <div className="text-slate-200">
          Office LAN is <span className="text-[#2DD4BF]">192.168.10.0/24</span>. Gateway is{' '}
          <span className="text-[#00E5FF]">192.168.10.1</span>. Pick a VALID usable host IP for PC-2:
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {opts.map((ip) => (
            <button
              key={ip}
              type="button"
              onClick={() => {
                setSelectedIp(ip);
                if (ip === '192.168.10.25') onSolve();
              }}
              className={`p-2.5 rounded-lg border cursor-pointer ${
                selectedIp === ip
                  ? ip === '192.168.10.25'
                    ? 'bg-[#39FF14]/15 border-[#39FF14] text-[#39FF14]'
                    : 'bg-[#FF4D6A]/15 border-[#FF4D6A] text-[#FF4D6A]'
                  : 'bg-[#11182E] border-white/10 text-slate-200'
              }`}
            >
              {ip}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const hostBits = 32 - cidr;
  const totalAddrs = Math.pow(2, hostBits);
  const usableHosts = Math.max(0, totalAddrs - 2);
  const netPct = Math.round((cidr / 32) * 100);

  return (
    <div className="space-y-4 text-xs font-mono">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor="cidr-slider" className="text-slate-200">
          CIDR Prefix: <strong className="text-[#00E5FF]">192.168.1.0/{cidr}</strong>
        </label>
        <span className="text-slate-300 tabular-nums">
          Usable Hosts: <strong className="text-[#39FF14]">{usableHosts.toLocaleString()}</strong>
        </span>
      </div>
      <input
        id="cidr-slider"
        type="range"
        min={20}
        max={30}
        value={cidr}
        onChange={(e) => {
          const val = Number(e.target.value);
          setCidr(val);
          if (val === 26) onSolve();
        }}
        className="w-full accent-[#00E5FF]"
      />
      <div className="h-6 rounded-lg overflow-hidden flex border border-white/15">
        <div
          style={{ width: `${netPct}%` }}
          className="bg-[#2DD4BF]/30 text-[#2DD4BF] flex items-center justify-center text-[10px] font-bold"
        >
          Network ({cidr} bits)
        </div>
        <div
          style={{ width: `${100 - netPct}%` }}
          className="bg-[#00E5FF]/20 text-[#00E5FF] flex items-center justify-center text-[10px] font-bold"
        >
          Host ({hostBits} bits)
        </div>
      </div>
      <div className="text-slate-400">
        Challenge: Slide CIDR to <strong className="text-white">/26</strong> (62 usable hosts per subnet) to unlock Subnet Master!
      </div>
    </div>
  );
};

/* 6. TCP vs UDP Race / Port Map / Port Scanner / HTTP Builder */
const TransportPortLab: React.FC<{ kind: LabKind; onSolve: () => void }> = ({ kind, onSolve }) => {
  const [loss, setLoss] = useState(20);
  const [raced, setRaced] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [selectedPort, setSelectedPort] = useState<number | null>(null);

  if (kind === 'port-map') {
    const ports = [
      { port: 22, svc: 'SSH', risk: 'Medium — Brute-force target if password weak' },
      { port: 23, svc: 'Telnet', risk: 'High — Sends passwords in plain text!' },
      { port: 80, svc: 'HTTP', risk: 'Medium — Unencrypted web traffic' },
      { port: 443, svc: 'HTTPS', risk: 'Low — TLS encrypted web traffic' },
      { port: 3389, svc: 'RDP', risk: 'High — Remote desktop often targeted' },
    ];
    return (
      <div className="space-y-3 text-xs font-mono">
        <div className="flex flex-wrap gap-2">
          {ports.map((p) => (
            <button
              key={p.port}
              type="button"
              onClick={() => {
                setSelectedPort(p.port);
                if (p.port === 23) onSolve();
              }}
              className={`px-3 py-2 rounded-lg border cursor-pointer ${
                selectedPort === p.port
                  ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-white'
                  : 'bg-[#11182E] border-white/10 text-slate-300'
              }`}
            >
              :{p.port} ({p.svc})
            </button>
          ))}
        </div>
        <div className="text-slate-400">
          Inspect the ports above and click the insecure plain-text remote login port (Telnet :23).
        </div>
        {selectedPort && (
          <div className="p-2.5 rounded-lg bg-[#11182E] border border-white/10 text-slate-200">
            Port {selectedPort}: {ports.find((x) => x.port === selectedPort)?.risk}
          </div>
        )}
      </div>
    );
  }

  if (kind === 'port-scanner' || kind === 'http-builder') {
    return (
      <div className="space-y-3 text-xs font-mono">
        <button
          type="button"
          onClick={() => {
            setScanned(true);
            onSolve();
          }}
          className="px-4 py-2 rounded-lg bg-[#00E5FF] text-[#0A0F1F] font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{kind === 'http-builder' ? 'Send GET /index.html HTTP/1.1' : 'Scan Fictional Lab Target 10.10.10.5'}</span>
        </button>
        {scanned && (
          <div className="rounded-lg bg-black/50 border border-white/10 p-3 space-y-1">
            {kind === 'http-builder' ? (
              <>
                <div className="text-[#39FF14]">HTTP/1.1 200 OK</div>
                <div className="text-slate-300">Content-Type: text/html; charset=UTF-8</div>
                <div className="text-[#00E5FF]">&lt;h1&gt;Salam from Network Nagar Server!&lt;/h1&gt;</div>
              </>
            ) : (
              <>
                <div className="text-[#39FF14]">22/tcp   OPEN     OpenSSH 8.9</div>
                <div className="text-[#F59E0B]">80/tcp   OPEN     nginx HTTP</div>
                <div className="text-slate-400">443/tcp  FILTERED Firewall Dropped</div>
                <div className="text-slate-500">3306/tcp CLOSED   MySQL</div>
              </>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4 text-xs font-mono">
      <div className="flex items-center justify-between">
        <label htmlFor="pkt-loss" className="text-slate-200">
          Simulated Network Packet Loss: <strong className="text-[#F59E0B]">{loss}%</strong>
        </label>
        <button
          type="button"
          onClick={() => {
            setRaced(true);
            onSolve();
          }}
          className="px-3 py-1.5 rounded-lg bg-[#00E5FF] text-[#0A0F1F] font-semibold cursor-pointer"
        >
          Start TCP vs UDP Race
        </button>
      </div>
      <input
        id="pkt-loss"
        type="range"
        min={0}
        max={50}
        value={loss}
        onChange={(e) => setLoss(Number(e.target.value))}
        className="w-full accent-[#00E5FF]"
      />
      {raced && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-[#11182E] border border-[#39FF14]/40 space-y-1">
            <div className="text-[#39FF14] font-bold">TCP (Reliable)</div>
            <div className="text-slate-300">Delivered: 100% (Retransmitted {Math.ceil(loss / 10)} lost packets)</div>
            <div className="text-slate-400">Latency: Higher due to ACKs</div>
          </div>
          <div className="p-3 rounded-lg bg-[#11182E] border border-[#00E5FF]/40 space-y-1">
            <div className="text-[#00E5FF] font-bold">UDP (Fast)</div>
            <div className="text-slate-300">Delivered: {100 - loss}% (No resends!)</div>
            <div className="text-slate-400">Latency: Lowest — finished first</div>
          </div>
        </div>
      )}
    </div>
  );
};

/* 7. Firewall Rule Builder Lab */
const FirewallRuleLab: React.FC<{ onSolve: () => void }> = ({ onSolve }) => {
  const [blockTelnetFirst, setBlockTelnetFirst] = useState(false);
  const [tested, setTested] = useState<'none' | 'allowed' | 'blocked'>('none');

  const fireTestPacket = () => {
    if (blockTelnetFirst) {
      setTested('blocked');
      onSolve();
    } else {
      setTested('allowed');
    }
  };

  return (
    <div className="space-y-3 text-xs font-mono">
      <div className="text-slate-300">
        Rule order matters! Put <span className="text-[#FF4D6A]">DENY TCP :23 (Telnet)</span> ABOVE{' '}
        <span className="text-[#39FF14]">ALLOW ANY</span>, then fire a test packet.
      </div>
      <div className="space-y-2">
        {(blockTelnetFirst
          ? ['1. DENY TCP Port 23 (Telnet)', '2. ALLOW TCP Port 443 (HTTPS)']
          : ['1. ALLOW ANY Port (Broad Rule)', '2. DENY TCP Port 23 (Telnet)']
        ).map((rule, idx) => (
          <div
            key={rule}
            className="px-3 py-2 rounded-lg bg-[#11182E] border border-white/10 flex items-center justify-between"
          >
            <span className={rule.includes('DENY') ? 'text-[#FF4D6A]' : 'text-[#39FF14]'}>
              {rule}
            </span>
            {idx === 0 && (
              <button
                type="button"
                onClick={() => {
                  setBlockTelnetFirst((v) => !v);
                  setTested('none');
                }}
                className="px-2 py-1 rounded bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                Swap Order
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={fireTestPacket}
          className="px-4 py-2 rounded-lg bg-[#00E5FF] text-[#0A0F1F] font-semibold cursor-pointer"
        >
          Fire Test Packet (:23)
        </button>
        {tested === 'blocked' && (
          <span className="text-[#39FF14] flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> BLOCKED by Rule #1! Chowkidar safe.
          </span>
        )}
        {tested === 'allowed' && (
          <span className="text-[#FF4D6A] flex items-center gap-1">
            <AlertTriangle className="w-4 h-4" /> Matched Rule #1 (ALLOW ANY) — insecure! Swap rules!
          </span>
        )}
      </div>
    </div>
  );
};

/* 8. Wi-Fi Signal Visualizer Lab */
const WifiSignalLab: React.FC<{ onSolve: () => void }> = ({ onSolve }) => {
  const [band, setBand] = useState<'2.4' | '5'>('2.4');
  const [distance, setDistance] = useState(25);
  const strength = Math.max(
    10,
    Math.round((band === '2.4' ? 98 - distance * 0.7 : 100 - distance * 1.35))
  );

  return (
    <div className="space-y-3 text-xs font-mono">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['2.4', '5'] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => {
                setBand(b);
                onSolve();
              }}
              className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
                band === b
                  ? 'bg-[#00E5FF] text-[#0A0F1F] border-[#00E5FF] font-semibold'
                  : 'bg-[#11182E] border-white/10 text-slate-300'
              }`}
            >
              {b} GHz Band
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[#00E5FF] tabular-nums">
          <Wifi className="w-4 h-4" />
          <span>Signal: {strength}%</span>
        </div>
      </div>
      <label className="block text-slate-300" htmlFor="wifi-dist">
        Distance from Router: {distance} meters
      </label>
      <input
        id="wifi-dist"
        type="range"
        min={2}
        max={60}
        value={distance}
        onChange={(e) => {
          setDistance(Number(e.target.value));
          onSolve();
        }}
        className="w-full accent-[#00E5FF]"
      />
      <p className="text-slate-400">
        {band === '2.4'
          ? '2.4 GHz travels farther through walls, slower max speed.'
          : '5 GHz is super fast up close, drops quickly through walls.'}
      </p>
    </div>
  );
};

/* 9. MITM Spotter Lab */
const MitmSpotterLab: React.FC<{ onSolve: () => void }> = ({ onSolve }) => {
  const [picked, setPicked] = useState('');
  const entries = [
    { ip: '192.168.1.1 (Gateway)', mac: 'AA:AA:AA:00:00:01', bad: false },
    { ip: '192.168.1.15 (Laptop)', mac: 'BB:BB:BB:00:00:15', bad: false },
    { ip: '192.168.1.99 (Unknown)', mac: 'AA:AA:AA:00:00:01', bad: true },
  ];

  return (
    <div className="space-y-3 text-xs font-mono">
      <div className="text-slate-200">
        Spot the ARP Spoofing anomaly: click the suspicious duplicate MAC entry!
      </div>
      <div className="space-y-2">
        {entries.map((e) => (
          <button
            key={e.ip}
            type="button"
            onClick={() => {
              setPicked(e.ip);
              if (e.bad) onSolve();
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-left cursor-pointer ${
              picked === e.ip
                ? e.bad
                  ? 'bg-[#39FF14]/15 border-[#39FF14] text-[#39FF14]'
                  : 'bg-[#FF4D6A]/15 border-[#FF4D6A] text-[#FF4D6A]'
                : 'bg-[#11182E] border-white/10 text-slate-200'
            }`}
          >
            <span>{e.ip}</span>
            <span>{e.mac}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

/* 10. DDoS Mitigator Lab with Recharts TrafficGraph */
const DdosMitigatorLab: React.FC<{ onSolve: () => void }> = ({ onSolve }) => {
  const [rateLimit, setRateLimit] = useState(false);
  const [cdnShield, setCdnShield] = useState(false);

  const data = useMemo(() => {
    const factor = (rateLimit ? 0.45 : 1) * (cdnShield ? 0.35 : 1);
    return [
      { t: '0s', rps: Math.round(1200 * factor) },
      { t: '2s', rps: Math.round(4800 * factor) },
      { t: '4s', rps: Math.round(9200 * factor) },
      { t: '6s', rps: Math.round(9800 * factor) },
      { t: '8s', rps: Math.round(8900 * factor) },
    ];
  }, [rateLimit, cdnShield]);

  const toggle = (which: 'rate' | 'cdn') => {
    const nextRate = which === 'rate' ? !rateLimit : rateLimit;
    const nextCdn = which === 'cdn' ? !cdnShield : cdnShield;
    setRateLimit(nextRate);
    setCdnShield(nextCdn);
    if (nextRate && nextCdn) onSolve();
  };

  return (
    <div className="space-y-3 text-xs font-mono">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-slate-200">Enable BOTH mitigations to rescue the server:</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => toggle('rate')}
            className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
              rateLimit
                ? 'bg-[#39FF14]/15 border-[#39FF14] text-[#39FF14]'
                : 'bg-[#11182E] border-white/15 text-slate-300'
            }`}
          >
            Rate Limiting: {rateLimit ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => toggle('cdn')}
            className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
              cdnShield
                ? 'bg-[#39FF14]/15 border-[#39FF14] text-[#39FF14]'
                : 'bg-[#11182E] border-white/15 text-slate-300'
            }`}
          >
            CDN / Blackhole: {cdnShield ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis dataKey="t" stroke="#64748B" fontSize={10} />
            <YAxis stroke="#64748B" fontSize={10} domain={[0, 10000]} />
            <Tooltip
              contentStyle={{ backgroundColor: '#11182E', borderColor: '#334155', fontSize: 11 }}
            />
            <Area
              type="monotone"
              dataKey="rps"
              stroke={rateLimit && cdnShield ? '#39FF14' : '#FF4D6A'}
              fill={rateLimit && cdnShield ? '#39FF1433' : '#FF4D6A33'}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/* 11. OSINT / Wireshark Filter / SOC Triage Lab */
const AnalystInvestigationLab: React.FC<{ kind: LabKind; onSolve: () => void }> = ({ kind, onSolve }) => {
  const [filterInput, setFilterInput] = useState('');
  const [choice, setChoice] = useState('');

  if (kind === 'wireshark-filter') {
    const packets = [
      { no: 1, proto: 'TCP', info: '10.0.0.5:51240 -> 10.0.0.10:22 [SYN]' },
      { no: 2, proto: 'DNS', info: 'Standard query A portal.fictional.lab' },
      { no: 3, proto: 'HTTP', info: 'GET /login HTTP/1.1' },
    ];
    const filtered = filterInput.trim()
      ? packets.filter((p) => p.proto.toLowerCase() === filterInput.trim().toLowerCase())
      : packets;

    return (
      <div className="space-y-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-2">
          <Terminal className="w-4 h-4 text-[#00E5FF]" />
          <input
            value={filterInput}
            onChange={(e) => {
              setFilterInput(e.target.value);
              if (e.target.value.trim().toLowerCase() === 'dns') onSolve();
            }}
            placeholder="Type filter: dns or tcp or http"
            className="flex-1 px-3 py-1.5 rounded-lg bg-[#11182E] border border-[#00E5FF]/40 text-white focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              setFilterInput('dns');
              onSolve();
            }}
            className="px-2.5 py-1.5 rounded bg-white/10 text-[#00E5FF] cursor-pointer flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" /> Try "dns"
          </button>
        </div>
        <div className="space-y-1">
          {filtered.map((p) => (
            <div key={p.no} className="p-2 rounded bg-[#11182E] border border-white/10 text-slate-200">
              #{p.no} [{p.proto}] {p.info}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const prompt =
    kind === 'osint-recon'
      ? 'Fictional Company "KarachiChaiTech" leaked a staging IP in public DNS TXT records. Which defense stops public info leaks?'
      : 'SOC Alert: 450 failed SSH logins in 10 seconds from 203.0.113.77. Best immediate triage action?';

  const opts =
    kind === 'osint-recon'
      ? [
          { label: 'Remove internal IPs from public DNS & audit exposed metadata', ok: true },
          { label: 'Turn off HTTPS completely', ok: false },
        ]
      : [
          { label: 'Block 203.0.113.77, enable Fail2Ban & enforce SSH keys', ok: true },
          { label: 'Ignore the alert because SSH is port 22', ok: false },
        ];

  return (
    <div className="space-y-3 text-xs font-mono">
      <div className="text-slate-200">{prompt}</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {opts.map((o) => (
          <button
            key={o.label}
            type="button"
            onClick={() => {
              setChoice(o.label);
              if (o.ok) onSolve();
            }}
            className={`p-3 rounded-lg border text-left cursor-pointer ${
              choice === o.label
                ? o.ok
                  ? 'bg-[#39FF14]/15 border-[#39FF14] text-[#39FF14]'
                  : 'bg-[#FF4D6A]/15 border-[#FF4D6A] text-[#FF4D6A]'
                : 'bg-[#11182E] border-white/10 text-slate-300'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
};
