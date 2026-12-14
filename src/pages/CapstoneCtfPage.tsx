import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ShieldCheck, Award, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useAcademyStore } from '../store/useAcademyStore';
import { ConfettiBurst } from '../components/gamification/GamificationWidgets';

interface WaveChallenge {
  id: number;
  title: string;
  alertRoman: string;
  alertEnglish: string;
  logLine: string;
  options: { label: string; correct: boolean; feedback: string }[];
}

const WAVES: WaveChallenge[] = [
  {
    id: 1,
    title: 'Wave 1 · Cleartext Telnet Intrusion',
    alertRoman: 'SIEM Alert: Unknown external IP port 23 (Telnet) par admin login try kar raha hai!',
    alertEnglish: 'External host probing cleartext Telnet port 23 with default passwords.',
    logLine: 'ALERT TCP 203.0.113.45:49210 -> 10.0.1.10:23 [SYN] Telnet Brute-Force',
    options: [
      { label: 'Rule #1: DENY TCP :23 + Enforce SSH (:22) Keys Only', correct: true, feedback: 'Telnet blocked and management encrypted over SSH!' },
      { label: 'Allow port 23 from ANY IP so admin never gets locked out', correct: false, feedback: 'Cleartext Telnet exposes passwords to sniffing and brute force.' },
    ],
  },
  {
    id: 2,
    title: 'Wave 2 · LAN ARP Spoofing (MITM)',
    alertRoman: 'Switch Alert: Gateway 10.0.1.1 aur Unknown Host 10.0.1.88 dono ka MAC same AA:FF:99 dikh raha hai!',
    alertEnglish: 'Duplicate MAC address detected claiming to own the Default Gateway IP.',
    logLine: 'WARN ARP_CONFLICT 10.0.1.1 is-at AA:FF:99:00:11:22 (Duplicate with .88)',
    options: [
      { label: 'Enable Switch Dynamic ARP Inspection (DAI) + Shut Port', correct: true, feedback: 'Forged ARP replies dropped at switch port!' },
      { label: 'Switch network from Switch back to Hub', correct: false, feedback: 'Hubs broadcast everything and make MITM sniffing trivial.' },
    ],
  },
  {
    id: 3,
    title: 'Wave 3 · SYN Flood DDoS Surge',
    alertRoman: 'Traffic Graph 12,000 req/sec par pahunch gaya — server SYN_RECEIVED queue full ho rahi hai!',
    alertEnglish: 'Botnet sending thousands of half-open SYNs exhausting server connection backlog.',
    logLine: 'CRITICAL TCP SYN_BACKLOG 99% FULL — 12,400 SYN/sec from distributed IPs',
    options: [
      { label: 'Enable SYN Cookies + Rate Limiting + Upstream CDN Scrubbing', correct: true, feedback: 'Origin server stabilized! Legitimate traffic flows cleanly.' },
      { label: 'Increase server RAM only without filtering SYNs', correct: false, feedback: 'Without SYN cookies and rate limits, bandwidth and sockets still saturate.' },
    ],
  },
  {
    id: 4,
    title: 'Wave 4 · Lateral Pivot & C2 Beacon',
    alertRoman: 'SIEM Alert: Guest Wi-Fi device internal Finance DB (:3306) scan kar raha hai aur har 60s par C2 IP ko ping bhejta hai.',
    alertEnglish: 'Compromised guest host scanning internal DB subnet and beaconing outbound every 60s.',
    logLine: 'HIGH EGRESS_BEACON 10.0.99.42 -> 198.51.100.77:8443 every 60.0s',
    options: [
      { label: 'Isolate Guest into Separate VLAN + Block Egress C2 + Enforce MFA', correct: true, feedback: 'Kill Chain broken! Internal Finance DB completely isolated.' },
      { label: 'Keep Guest and Finance on same flat /16 subnet', correct: false, feedback: 'Flat networks allow instant lateral pivoting across departments.' },
    ],
  },
];

export const CapstoneCtfPage: React.FC = () => {
  const setCapstonePassed = useAcademyStore((s) => s.setCapstonePassed);
  const capstonePassed = useAcademyStore((s) => s.capstonePassed);
  const addXp = useAcademyStore((s) => s.addXp);
  const reducedMotion = useAcademyStore((s) => s.reducedMotionOverride);

  const [waveIdx, setWaveIdx] = useState(0);
  const [selected, setSelected] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const wave = WAVES[waveIdx];

  const handleChoose = (opt: { label: string; correct: boolean; feedback: string }) => {
    setSelected(opt.label);
    if (opt.correct) {
      setStatus('correct');
      addXp(50);
    } else {
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    if (waveIdx + 1 < WAVES.length) {
      setWaveIdx((i) => i + 1);
      setSelected('');
      setStatus('idle');
    } else {
      setCapstonePassed();
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <ConfettiBurst active={capstonePassed} />

      <div>
        <div className="text-xs font-mono text-[#39FF14]">Module 13 · Final Capstone Challenge</div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
          Defend Network Nagar — Capstone CTF
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Neutralize all 4 simulated attack waves to earn the Cyber Range Defender badge and unlock your Certificate.
        </p>
      </div>

      {/* Wave Progress Bar */}
      <div className="grid grid-cols-4 gap-2">
        {WAVES.map((w, i) => (
          <div
            key={w.id}
            className={`h-2 rounded-full ${
              capstonePassed || i < waveIdx || (i === waveIdx && status === 'correct')
                ? 'bg-[#39FF14]'
                : i === waveIdx
                ? 'bg-[#00E5FF]'
                : 'bg-white/10'
            }`}
          />
        ))}
      </div>

      {capstonePassed ? (
        <div className="rounded-2xl bg-[#11182E] border border-[#39FF14]/50 p-8 text-center space-y-4">
          <Award className="w-12 h-12 text-[#39FF14] mx-auto" />
          <h2 className="font-display font-bold text-2xl text-white">
            Network Nagar Defended!
          </h2>
          <p className="text-sm text-slate-300 max-w-md mx-auto">
            Shabash! You stopped Telnet brute-force, ARP spoofing, SYN DDoS, and C2 pivoting. Your Certificate of Completion is ready.
          </p>
          <Link
            to="/certificate"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#39FF14] text-[#0A0F1F] font-semibold text-sm hover:bg-[#65FF47] transition-colors"
          >
            <Award className="w-4 h-4" />
            <span>View Printable Certificate</span>
          </Link>
        </div>
      ) : (
        <motion.div
          key={wave.id}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-[#11182E] border border-white/15 p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#FF4D6A] font-display font-bold text-lg">
              <ShieldAlert className="w-5 h-5" />
              <span>{wave.title}</span>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Wave {waveIdx + 1}/{WAVES.length}
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="text-sm text-white">{wave.alertRoman}</p>
            <p className="text-xs text-slate-400">{wave.alertEnglish}</p>
          </div>

          <pre className="p-3 rounded-xl bg-[#0A0F1F] border border-[#FF4D6A]/40 text-xs font-mono text-[#FF4D6A] overflow-x-auto">
            {wave.logLine}
          </pre>

          <div className="space-y-2.5">
            {wave.options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleChoose(opt)}
                className={`w-full text-left p-4 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                  selected === opt.label
                    ? opt.correct
                      ? 'bg-[#39FF14]/15 border-[#39FF14] text-white'
                      : 'bg-[#FF4D6A]/15 border-[#FF4D6A] text-white'
                    : 'bg-[#0A0F1F] border-white/10 text-slate-200 hover:border-[#00E5FF]/50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {status !== 'idle' && (
            <div
              className={`rounded-xl p-3.5 border flex items-center justify-between gap-3 text-xs ${
                status === 'correct'
                  ? 'bg-[#39FF14]/10 border-[#39FF14]/45 text-slate-100'
                  : 'bg-[#FF4D6A]/10 border-[#FF4D6A]/45 text-slate-100'
              }`}
            >
              <div className="flex items-center gap-2">
                {status === 'correct' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#39FF14] shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#FF4D6A] shrink-0" />
                )}
                <span>{wave.options.find((o) => o.label === selected)?.feedback}</span>
              </div>
              {status === 'correct' && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 rounded-lg bg-[#39FF14] text-[#0A0F1F] font-semibold shrink-0 cursor-pointer"
                >
                  {waveIdx + 1 < WAVES.length ? 'Next Wave' : 'Claim Victory!'}
                </button>
              )}
            </div>
          )}

          <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#39FF14]" />
            <span>100% Simulated SOC Defense Sandbox</span>
          </div>
        </motion.div>
      )}
    </div>
  );
};
