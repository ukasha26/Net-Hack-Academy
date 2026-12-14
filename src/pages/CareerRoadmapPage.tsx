import React from 'react';
import { ArrowRight, Briefcase, Award } from 'lucide-react';

const STAGES = [
  {
    step: '01. Networking Foundation',
    roman: 'Binary, OSI/TCP-IP, Subnetting, Routing, Firewalls — yahan se har cyber career shuru hota hai.',
    skills: ['IPv4 / CIDR', 'DNS / DHCP / ARP', 'TCP 3-Way Handshake', 'Wireshark'],
    certs: ['CompTIA Network+', 'Cisco CCNA'],
  },
  {
    step: '02. Linux & Operating Systems',
    roman: 'Terminal mastery, file permissions, bash scripting, aur process monitoring.',
    skills: ['Linux CLI', 'Permissions & sudo', 'Logs (/var/log)', 'Bash'],
    certs: ['Linux+', 'RHCSA'],
  },
  {
    step: '03. Scripting & Automation',
    roman: 'Python aur Bash se repetitive recon, log parsing, aur automation tools banana.',
    skills: ['Python Sockets', 'Regex Log Parsing', 'APIs & JSON'],
    certs: ['Python Security Scripting'],
  },
  {
    step: '04. Security Fundamentals',
    roman: 'CIA Triad, Cryptography (TLS), IAM/MFA, SIEM monitoring, aur Incident Response.',
    skills: ['SIEM Alerts', 'Snort/Suricata IDS', 'Zero Trust', 'MITRE ATT&CK'],
    certs: ['CompTIA Security+', 'ISC2 CC'],
  },
  {
    step: '05. Ethical Pentesting (Red Team) OR SOC (Blue Team)',
    roman: 'Apni pasand ka track chunein: Offensive authorized testing ya Defensive threat hunting.',
    skills: ['Nmap / Burp Suite', 'SOC Triage', 'Packet Forensics'],
    certs: ['eJPT', 'PNPT', 'BTL1', 'CySA+', 'CEH'],
  },
  {
    step: '06. Specialization',
    roman: 'Cloud Security (AWS/GCP), Malware Analysis, Red Teaming, ya Network Security Architecture.',
    skills: ['Cloud IAM', 'Kubernetes NetPol', 'Threat Intel'],
    certs: ['OSCP', 'AWS Security', 'CISSP'],
  },
];

export const CareerRoadmapPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-white">
          Cybersecurity Career Roadmap
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          Networking → Linux → Scripting → Security Fundamentals → Pentesting / SOC → Specialization
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {STAGES.map((s) => (
          <div
            key={s.step}
            className="rounded-2xl bg-[#11182E] border border-white/10 p-5 space-y-3"
          >
            <h2 className="font-display font-bold text-lg text-[#00E5FF]">{s.step}</h2>
            <p className="text-xs text-slate-200 leading-relaxed">{s.roman}</p>
            <div className="text-xs font-mono text-slate-300">
              Skills: {s.skills.join(' · ')}
            </div>
            <div className="text-xs font-mono text-[#39FF14] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span>Certs: {s.certs.join(' · ')}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-[#11182E] border border-[#8B5CF6]/40 p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-display font-bold text-white">
          <Briefcase className="w-4 h-4 text-[#8B5CF6]" />
          <span>Entry-Level Roles You Can Target</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {[
            {
              role: 'SOC Analyst (Tier 1)',
              desc: 'Monitors SIEM dashboards, investigates Wireshark pcaps, and triages phishing or brute-force alerts.',
            },
            {
              role: 'Network Security Engineer',
              desc: 'Designs VLANs, configures Firewalls/VPNs, audits routing tables, and eliminates single points of failure.',
            },
            {
              role: 'Junior Penetration Tester',
              desc: 'Conducts authorized Nmap/web assessments within written Rules of Engagement and writes fix reports.',
            },
          ].map((r) => (
            <div key={r.role} className="p-4 rounded-xl bg-[#0A0F1F] border border-white/10 space-y-1.5">
              <div className="font-semibold text-white flex items-center gap-1">
                <span>{r.role}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#00E5FF]" />
              </div>
              <p className="text-slate-400 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
