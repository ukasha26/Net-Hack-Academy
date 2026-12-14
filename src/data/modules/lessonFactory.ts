import { LessonAnimationConfig, MicroLesson } from '../../types/academy';

export const PRESET_NODES = {
  twoHousesAnalogy: [
    { id: 'n1', label: 'Bilal ka Ghar', metaphor: 'Sender Device', icon: 'house' as const, x: 18, y: 52 },
    { id: 'n2', label: 'Gali', metaphor: 'Cable / Wire', icon: 'road' as const, x: 50, y: 52 },
    { id: 'n3', label: 'Sara ka Ghar', metaphor: 'Receiver Device', icon: 'house' as const, x: 82, y: 52 },
  ],
  twoPcsTech: [
    { id: 'n1', label: 'PC-A', metaphor: '192.168.1.10', role: 'Sender Host', icon: 'pc' as const, x: 18, y: 52 },
    { id: 'n2', label: 'Switch', metaphor: 'MAC Table', role: 'L2 Switch', icon: 'switch' as const, x: 50, y: 52 },
    { id: 'n3', label: 'PC-B', metaphor: '192.168.1.20', role: 'Receiver Host', icon: 'pc' as const, x: 82, y: 52 },
  ],
  clickAnalogy: [
    { id: 'browser', label: 'Aapka Ghar', metaphor: 'Browser', icon: 'house' as const, x: 14, y: 54 },
    { id: 'router', label: 'Main Chowk', metaphor: 'Router', icon: 'dak' as const, x: 38, y: 54 },
    { id: 'dns', label: 'Phone Diary', metaphor: 'DNS', icon: 'darwaza' as const, x: 62, y: 26 },
    { id: 'server', label: 'Badi Dukan', metaphor: 'Web Server', icon: 'server' as const, x: 86, y: 54 },
  ],
  clickTech: [
    { id: 'browser', label: 'Browser', role: '192.168.1.15', icon: 'pc' as const, x: 14, y: 54 },
    { id: 'router', label: 'Router/ISP', role: 'Default Gateway', icon: 'router' as const, x: 38, y: 54 },
    { id: 'dns', label: 'DNS Server', role: '8.8.8.8:53', icon: 'dns' as const, x: 62, y: 26 },
    { id: 'server', label: 'Web Server', role: '93.184.216.34:443', icon: 'server' as const, x: 86, y: 54 },
  ],
  firewallAnalogy: [
    { id: 'n1', label: 'Bahar ka Banda', metaphor: 'External Traffic', icon: 'device' as const, x: 16, y: 54 },
    { id: 'fw', label: 'Chowkidar', metaphor: 'Firewall Rules', icon: 'chowkidar' as const, x: 50, y: 54 },
    { id: 'n3', label: 'Society Ghar', metaphor: 'Internal Server', icon: 'house' as const, x: 84, y: 54 },
  ],
  firewallTech: [
    { id: 'n1', label: 'Client / WAN', role: '203.0.113.9', icon: 'cloud' as const, x: 16, y: 54 },
    { id: 'fw', label: 'Firewall', role: 'Stateful Filter', icon: 'firewall' as const, x: 50, y: 54 },
    { id: 'n3', label: 'App Server', role: '10.0.1.20:443', icon: 'server' as const, x: 84, y: 54 },
  ],
  mitmAnalogy: [
    { id: 'n1', label: 'Ali', metaphor: 'Victim PC', icon: 'house' as const, x: 16, y: 56 },
    { id: 'atk', label: 'Jaali Dakya', metaphor: 'Attacker MITM', icon: 'chowkidar' as const, x: 50, y: 25 },
    { id: 'n3', label: 'Dak Khana', metaphor: 'Gateway Router', icon: 'dak' as const, x: 84, y: 56 },
  ],
  mitmTech: [
    { id: 'n1', label: 'Victim PC', role: '192.168.1.10', icon: 'pc' as const, x: 16, y: 56 },
    { id: 'atk', label: 'Attacker (Sim)', role: 'Spoofed ARP', icon: 'attacker' as const, x: 50, y: 25 },
    { id: 'n3', label: 'Gateway', role: '192.168.1.1', icon: 'router' as const, x: 84, y: 56 },
  ],
};

export const STANDARD_DEEP_DIVE: LessonAnimationConfig['deepDiveData'] = {
  headerLayers: [
    {
      name: 'Layer 2 · Ethernet Header (Blue)',
      colorKey: 'ethernet',
      fields: [
        { label: 'Dst MAC', value: 'BB:BB:BB:11:22:33', bits: '10111011 10111011 ...', hex: 'BB BB BB 11 22 33' },
        { label: 'Src MAC', value: 'AA:AA:AA:44:55:66', bits: '10101010 10101010 ...', hex: 'AA AA AA 44 55 66' },
        { label: 'EtherType', value: 'IPv4 (0x0800)', bits: '00001000 00000000', hex: '08 00' },
      ],
    },
    {
      name: 'Layer 3 · IPv4 Header (Teal)',
      colorKey: 'ip',
      fields: [
        { label: 'Src IP', value: '192.168.1.10', bits: '11000000 10101000 00000001 00001010', hex: 'C0 A8 01 0A' },
        { label: 'Dst IP', value: '10.0.2.50', bits: '00001010 00000000 00000010 00110010', hex: '0A 00 02 32' },
        { label: 'TTL', value: '64', bits: '01000000', hex: '40' },
      ],
    },
    {
      name: 'Layer 4 · TCP Header (Orange)',
      colorKey: 'tcp',
      fields: [
        { label: 'Src Port', value: '51420', bits: '11001000 11011100', hex: 'C8 DC' },
        { label: 'Dst Port', value: '443 (HTTPS)', bits: '00000001 10111011', hex: '01 BB' },
        { label: 'Flags', value: 'SYN / ACK', bits: '00010010', hex: '12' },
      ],
    },
    {
      name: 'Layer 7 · Payload (White)',
      colorKey: 'payload',
      fields: [
        { label: 'Data', value: 'Salam Pakit!', bits: '01010011 01100001 ...', hex: '53 61 6C 61 6D' },
      ],
    },
  ],
  formulaNote: 'Frame Size = 14B Ethernet + 20B IPv4 + 20B TCP + Payload + 4B FCS',
};

export function createLesson(lesson: MicroLesson): MicroLesson {
  return lesson;
}
