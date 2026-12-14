import React, { useState } from 'react';
import { Terminal, HelpCircle } from 'lucide-react';

interface TerminalEntry {
  cmd: string;
  output: string[];
  kyaHuaRoman: string;
}

const SUPPORTED_COMMANDS = [
  'help',
  'ping 8.8.8.8',
  'traceroute google.com',
  'ifconfig',
  'ipconfig',
  'nslookup google.com',
  'dig google.com',
  'netstat',
  'arp -a',
  'nmap -sS 10.10.10.5',
  'curl https://example.lab',
  'whois example.lab',
  'tcpdump -i eth0',
  'pwd',
  'ls',
  'cat readme.txt',
  'history',
  'clear',
];

function executeSimulatedCommand(raw: string, historyList: string[]): { output: string[]; kyaHuaRoman: string } {
  const cmd = raw.trim();
  const base = cmd.split(/\s+/)[0].toLowerCase();

  if (base === 'help') {
    return {
      output: [
        'Available Simulated Lab Commands (100% Safe Offline Sandbox):',
        '  ping <host>       traceroute <host>    ifconfig / ipconfig',
        '  nslookup <dom>    dig <dom>            netstat',
        '  arp -a            nmap -sS 10.10.10.5  curl <url>',
        '  whois <dom>       tcpdump -i eth0      pwd / ls / cat / history / clear',
      ],
      kyaHuaRoman: 'Ye command saare simulated networking aur ethical lab commands ki list dikhata hai.',
    };
  }
  if (base === 'ping') {
    const target = cmd.split(/\s+/)[1] || '8.8.8.8';
    return {
      output: [
        `PING ${target} (${target}): 56 data bytes`,
        `64 bytes from ${target}: icmp_seq=1 ttl=57 time=18.4 ms`,
        `64 bytes from ${target}: icmp_seq=2 ttl=57 time=19.1 ms`,
        `64 bytes from ${target}: icmp_seq=3 ttl=57 time=18.2 ms`,
        `--- ${target} ping statistics: 3 packets transmitted, 3 received, 0% loss ---`,
      ],
      kyaHuaRoman: `Aapke PC ne ${target} ko 3 ICMP Echo packets bheje aur ~18ms mein jawab aa gaya — matlab rasta bilkul theek hai!`,
    };
  }
  if (base === 'traceroute') {
    const target = cmd.split(/\s+/)[1] || 'google.com';
    return {
      output: [
        `traceroute to ${target} (142.250.183.14), 30 hops max`,
        ` 1  192.168.1.1 (Home Gateway)       1.4 ms`,
        ` 2  10.220.0.1 (ISP Karachi Core)     8.9 ms`,
        ` 3  185.44.12.2 (Subsea Fiber)      92.3 ms`,
        ` 4  142.250.183.14 (Target Server)  118.6 ms`,
      ],
      kyaHuaRoman: 'Traceroute ne TTL 1, 2, 3 badha kar dikhaya ke aapka packet ghar ke router se ISP aur undersea cable hote hue server tak gaya.',
    };
  }
  if (base === 'ifconfig' || base === 'ipconfig') {
    return {
      output: [
        'eth0: flags=4163<UP,BROADCAST,RUNNING>  mtu 1500',
        '      inet 192.168.1.15  netmask 255.255.255.0  broadcast 192.168.1.255',
        '      ether aa:bb:cc:11:22:33  (Ethernet MAC)',
        '      Default Gateway: 192.168.1.1   DNS: 8.8.8.8',
      ],
      kyaHuaRoman: 'Is command ne aapke device ka apna IP (192.168.1.15), Subnet Mask (/24), MAC address, aur Gateway dikhaya.',
    };
  }
  if (base === 'nslookup' || base === 'dig') {
    const dom = cmd.split(/\s+/)[1] || 'google.com';
    return {
      output: [
        `; <<>> Sim-DNS Resolver <<>> ${dom}`,
        `Server:   8.8.8.8:53`,
        `Answer:   ${dom}.   300  IN  A  142.250.183.14`,
      ],
      kyaHuaRoman: `Phone directory (DNS 8.8.8.8) se poocha gaya to pata chala ${dom} ka asli IP 142.250.183.14 hai.`,
    };
  }
  if (base === 'netstat') {
    return {
      output: [
        'Proto  Local Address         Foreign Address       State',
        'tcp    192.168.1.15:51420    142.250.183.14:443    ESTABLISHED',
        'tcp    192.168.1.15:22       0.0.0.0:*             LISTEN',
        'udp    192.168.1.15:68       0.0.0.0:*             DHCP_BOUND',
      ],
      kyaHuaRoman: 'Netstat dikhata hai ke is waqt aapke computer par kaunse ports khule (LISTEN) hain aur kis server se connection juda (ESTABLISHED) hai.',
    };
  }
  if (base === 'arp') {
    return {
      output: [
        'Address          HWtype  HWaddress           Iface',
        '192.168.1.1      ether   aa:aa:aa:00:00:01   eth0   (Gateway)',
        '192.168.1.20     ether   bb:bb:bb:00:00:20   eth0   (Office-PC)',
      ],
      kyaHuaRoman: 'ARP table dikhati hai ke local LAN mein kis IP ka MAC address kya hai — agar 2 IPs par ek hi MAC dikhe to ARP Spoofing ka shuba hota hai!',
    };
  }
  if (base === 'nmap') {
    if (!cmd.includes('10.10.10.') && !cmd.includes('192.168.')) {
      return {
        output: ['[SAFETY BLOCK] Nmap only allowed on fictional lab targets (e.g. 10.10.10.5 or 192.168.1.0/24).'],
        kyaHuaRoman: 'Ethical Safety Rule: Public real internet IPs scan karna mana hai — sirf fictional lab target `10.10.10.5` scan karein!',
      };
    }
    return {
      output: [
        'Starting Nmap 7.94 (Simulated Lab Range)',
        'Nmap scan report for lab-target (10.10.10.5)',
        'PORT     STATE    SERVICE    VERSION',
        '22/tcp   open     ssh        OpenSSH 8.9',
        '80/tcp   open     http       nginx 1.24',
        '443/tcp  filtered https      (Firewall dropped probe)',
      ],
      kyaHuaRoman: 'Nmap ne lab target 10.10.10.5 par SYN scan chalaya: Port 22 aur 80 khule mile jabke 443 firewall ne filter kar rakha hai.',
    };
  }
  if (base === 'curl') {
    return {
      output: [
        '< HTTP/1.1 200 OK',
        '< Content-Type: text/html; charset=UTF-8',
        '< Strict-Transport-Security: max-age=31536000',
        '<html><body><h1>Fictional Lab Portal</h1></body></html>',
      ],
      kyaHuaRoman: 'curl ne bina browser khole seedha command line se HTTP request bhej kar server ka raw HTML aur security headers dikha diye.',
    };
  }
  if (base === 'whois') {
    return {
      output: [
        'Domain Name: EXAMPLE.LAB',
        'Registrar: Fictional Educational Registry',
        'Name Server: NS1.EXAMPLE.LAB',
        'Creation Date: 2024-01-15',
      ],
      kyaHuaRoman: 'WHOIS kisi domain ki public registration maloomat (registrar aur name servers) check karta hai — OSINT mein bohot kaam aata hai.',
    };
  }
  if (base === 'tcpdump') {
    return {
      output: [
        'listening on eth0, capture size 262144 bytes',
        '09:12:01.102 IP 192.168.1.15.51420 > 10.10.10.5.443: Flags [S], seq 100',
        '09:12:01.119 IP 10.10.10.5.443 > 192.168.1.15.51420: Flags [S.], seq 300, ack 101',
        '09:12:01.120 IP 192.168.1.15.51420 > 10.10.10.5.443: Flags [.], ack 301',
      ],
      kyaHuaRoman: 'tcpdump ne wire par guzarta live TCP 3-way handshake ([S] -> [S.] -> [.]) capture karke dikhaya!',
    };
  }
  if (base === 'pwd') {
    return { output: ['/home/student/cyber-range'], kyaHuaRoman: 'pwd (Print Working Directory) batata hai aap abhi kis folder mein khare hain.' };
  }
  if (base === 'ls') {
    return { output: ['notes.md   packets.pcap   readme.txt   wordlists/'], kyaHuaRoman: 'ls current folder ke andar ki saari files aur folders dikhata hai.' };
  }
  if (base === 'cat') {
    return { output: ['NetHack Academy Lab Target: 10.10.10.5 (Authorized Sandbox)'], kyaHuaRoman: 'cat kisi text file ka content screen par khol deta hai.' };
  }
  if (base === 'mkdir') {
    return { output: [`Created directory '${cmd.split(/\s+/)[1] || 'new_lab'}'`], kyaHuaRoman: 'mkdir ek naya folder banata hai.' };
  }
  if (base === 'history') {
    return { output: historyList.map((h, i) => `  ${i + 1}  ${h}`), kyaHuaRoman: 'history aapke pehle chalaye gaye saare commands dikhati hai.' };
  }

  return {
    output: [`Command '${cmd}' not found in simulator. Type 'help' to see available commands.`],
    kyaHuaRoman: `'help' likh kar dekhein ke is safe lab terminal mein kaunse commands supported hain.`,
  };
}

export const TerminalSimulatorPage: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      cmd: 'help',
      output: executeSimulatedCommand('help', []).output,
      kyaHuaRoman: 'Click any quick command button above or type below! Tab auto-completes commands.',
    },
  ]);

  const runCommand = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    if (clean.toLowerCase() === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }
    const nextHistory = [...history, clean];
    setHistory(nextHistory);
    const res = executeSimulatedCommand(clean, nextHistory);
    setEntries((prev) => [...prev, { cmd: clean, ...res }]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const match = SUPPORTED_COMMANDS.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    }
  };

  const latest = entries[entries.length - 1];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Terminal Simulator</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          100% simulated safe lab environment. Every command includes a Roman Urdu "Kya hua?" explanation.
        </p>
      </div>

      {/* Quick Command Bar */}
      <div className="flex flex-wrap gap-1.5">
        {[
          'ping 8.8.8.8',
          'traceroute google.com',
          'ifconfig',
          'nslookup google.com',
          'arp -a',
          'netstat',
          'nmap -sS 10.10.10.5',
          'tcpdump -i eth0',
          'curl https://example.lab',
        ].map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => runCommand(q)}
            className="px-2.5 py-1.5 rounded-lg bg-[#11182E] border border-[#00E5FF]/35 hover:bg-[#00E5FF]/15 text-[#00E5FF] font-mono text-xs cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 rounded-2xl bg-[#060913] border border-white/15 overflow-hidden font-mono text-xs">
          <div className="px-4 py-2.5 bg-[#11182E] border-b border-white/10 flex items-center gap-2 text-slate-300">
            <Terminal className="w-4 h-4 text-[#39FF14]" />
            <span>student@nethack-cyber-range:~ (Tab to autocomplete)</span>
          </div>

          <div className="p-4 h-80 overflow-y-auto space-y-3">
            {entries.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-[#39FF14]">student@nethack-range:~$ {entry.cmd}</div>
                {entry.output.map((line, lIdx) => (
                  <div key={lIdx} className="text-slate-200 whitespace-pre-wrap">
                    {line}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="p-3 border-t border-white/10 flex items-center gap-2 bg-[#0A0F1F]"
          >
            <span className="text-[#39FF14]">$</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type command (e.g., ping 8.8.8.8, nmap -sS 10.10.10.5)..."
              className="flex-1 bg-transparent text-white focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-[#00E5FF] text-[#0A0F1F] font-semibold cursor-pointer"
            >
              Run
            </button>
          </form>
        </div>

        {/* Kya Hua? Roman Urdu Explanation Side Panel */}
        <div className="lg:col-span-4 rounded-2xl bg-[#11182E] border border-[#F59E0B]/35 p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#F59E0B]">
            <HelpCircle className="w-4 h-4" />
            <span>Kya hua? (Roman Urdu Breakdown)</span>
          </div>
          {latest ? (
            <div className="space-y-2">
              <div className="text-xs font-mono text-[#00E5FF]">$ {latest.cmd}</div>
              <p className="text-sm text-slate-100 leading-relaxed">{latest.kyaHuaRoman}</p>
            </div>
          ) : (
            <p className="text-xs text-slate-400">Run any command to see what happened under the hood.</p>
          )}
        </div>
      </div>
    </div>
  );
};
