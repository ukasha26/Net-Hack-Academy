import { BadgeDef } from '../types/academy';

export const BADGES: BadgeDef[] = [
  { id: 'badge-mod-00', title: 'Foundations Spark', description: 'Completed Module 00: Bits, Binary, Cables & Linux Basics', category: 'module', iconName: 'Cpu', color: '#00E5FF' },
  { id: 'badge-mod-01', title: 'Packet Pathfinder', description: 'Completed Module 01: OSI, TCP/IP & Encapsulation', category: 'module', iconName: 'Layers', color: '#00E5FF' },
  { id: 'badge-mod-02', title: 'Hardware Architect', description: 'Completed Module 02: Switches, Routers & NICs', category: 'module', iconName: 'Router', color: '#60A5FA' },
  { id: 'badge-mod-03', title: 'IP Navigator', description: 'Completed Module 03: IPv4, Subnetting, NAT & DNS', category: 'module', iconName: 'MapPin', color: '#2DD4BF' },
  { id: 'badge-mod-04', title: 'Port Keeper', description: 'Completed Module 04: TCP/UDP, Handshakes & Ports', category: 'module', iconName: 'DoorOpen', color: '#FB923C' },
  { id: 'badge-mod-05', title: 'Topology Designer', description: 'Completed Module 05: Star, Mesh & Resilient Networks', category: 'module', iconName: 'Share2', color: '#00E5FF' },
  { id: 'badge-mod-06', title: 'Route Whisperer', description: 'Completed Module 06: Routing Tables, VLANs & STP', category: 'module', iconName: 'GitBranch', color: '#8B5CF6' },
  { id: 'badge-mod-07', title: 'Chowkidar Chief', description: 'Completed Module 07: Firewalls, DMZ, VPNs & Tor', category: 'module', iconName: 'Shield', color: '#39FF14' },
  { id: 'badge-mod-08', title: 'Airwave Sentinel', description: 'Completed Module 08: Wi-Fi 4-Way Handshake & IoT Security', category: 'module', iconName: 'Wifi', color: '#00E5FF' },
  { id: 'badge-mod-09', title: 'Threat Analyst', description: 'Completed Module 09: MITM, ARP Spoofing & DDoS Defense', category: 'module', iconName: 'Eye', color: '#FF4D6A' },
  { id: 'badge-mod-10', title: 'Kill Chain Strategist', description: 'Completed Module 10: Recon, Kill Chain & Pivoting', category: 'module', iconName: 'Crosshair', color: '#F59E0B' },
  { id: 'badge-mod-11', title: 'Toolbox Operator', description: 'Completed Module 11: Nmap, Wireshark & Ethical Tooling', category: 'module', iconName: 'Terminal', color: '#8B5CF6' },
  { id: 'badge-mod-12', title: 'Incident Historian', description: 'Completed Module 12: Real-World Breaches & SOC Triage', category: 'module', iconName: 'FileSearch', color: '#F59E0B' },
  { id: 'badge-mod-13', title: 'Cyber Range Defender', description: 'Completed Module 13 & Capstone Defense CTF', category: 'module', iconName: 'Award', color: '#39FF14' },

  // Special achievement badges
  { id: 'special-first-packet', title: 'First Packet', description: 'Sent Pakit through your very first micro-lesson', category: 'special', iconName: 'Sparkles', color: '#00E5FF' },
  { id: 'special-bit-wizard', title: 'Bit Wizard', description: 'Mastered binary lamps, ASCII, and cables in Module 00', category: 'special', iconName: 'Binary', color: '#8B5CF6' },
  { id: 'special-subnet-master', title: 'Subnet Master', description: 'Solved the Subnetting & IP Allocation lab challenge', category: 'special', iconName: 'Sliders', color: '#2DD4BF' },
  { id: 'special-mitm-spotter', title: 'MITM Spotter', description: 'Detected a simulated ARP spoofing attack in the lab', category: 'special', iconName: 'SearchCheck', color: '#FF4D6A' },
  { id: 'special-firewall-guardian', title: 'Firewall Guardian', description: 'Built and tested ordered firewall allow/deny rules', category: 'special', iconName: 'ShieldCheck', color: '#39FF14' },
];
