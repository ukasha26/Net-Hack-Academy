import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Binary } from 'lucide-react';
import { STORY_COLORS } from '../data/colors';

interface CapturedPacket {
  no: number;
  time: string;
  src: string;
  dst: string;
  proto: string;
  info: string;
  layers: {
    name: string;
    colorKey: 'ethernet' | 'ip' | 'tcp' | 'payload';
    fields: { label: string; value: string; hex: string; bits: string }[];
  }[];
}

const CAPTURED_PACKETS: CapturedPacket[] = [
  {
    no: 1,
    time: '0.0001',
    src: '192.168.1.15',
    dst: '8.8.8.8',
    proto: 'DNS',
    info: 'Standard query A nethack.lab',
    layers: [
      {
        name: 'Layer 2 · Ethernet II',
        colorKey: 'ethernet',
        fields: [
          { label: 'Dst MAC', value: 'aa:aa:aa:00:00:01 (Gateway)', hex: 'AA AA AA 00 00 01', bits: '10101010 10101010 ...' },
          { label: 'Src MAC', value: 'bb:bb:bb:11:22:33 (Laptop)', hex: 'BB BB BB 11 22 33', bits: '10111011 10111011 ...' },
        ],
      },
      {
        name: 'Layer 3 · IPv4',
        colorKey: 'ip',
        fields: [
          { label: 'Src IP', value: '192.168.1.15', hex: 'C0 A8 01 0F', bits: '11000000 10101000 00000001 00001111' },
          { label: 'Dst IP', value: '8.8.8.8', hex: '08 08 08 08', bits: '00001000 00001000 00001000 00001000' },
          { label: 'TTL', value: '64', hex: '40', bits: '01000000' },
        ],
      },
      {
        name: 'Layer 4 · UDP',
        colorKey: 'tcp',
        fields: [
          { label: 'Src Port', value: '53112', hex: 'CF 78', bits: '11001111 01111000' },
          { label: 'Dst Port', value: '53 (DNS)', hex: '00 35', bits: '00000000 00110101' },
        ],
      },
      {
        name: 'Layer 7 · DNS Query',
        colorKey: 'payload',
        fields: [
          { label: 'Query Name', value: 'nethack.lab (Type A)', hex: '6E 65 74 68 61 63 6B', bits: '01101110 01100101 ...' },
        ],
      },
    ],
  },
  {
    no: 2,
    time: '0.0142',
    src: '192.168.1.15',
    dst: '10.10.10.5',
    proto: 'TCP',
    info: '51420 -> 443 [SYN] Seq=100',
    layers: [
      {
        name: 'Layer 2 · Ethernet II',
        colorKey: 'ethernet',
        fields: [
          { label: 'Dst MAC', value: 'aa:aa:aa:00:00:01', hex: 'AA AA AA 00 00 01', bits: '10101010 10101010 ...' },
        ],
      },
      {
        name: 'Layer 3 · IPv4',
        colorKey: 'ip',
        fields: [
          { label: 'Src IP', value: '192.168.1.15', hex: 'C0 A8 01 0F', bits: '11000000 10101000 00000001 00001111' },
          { label: 'Dst IP', value: '10.10.10.5', hex: '0A 0A 0A 05', bits: '00001010 00001010 00001010 00000101' },
        ],
      },
      {
        name: 'Layer 4 · TCP',
        colorKey: 'tcp',
        fields: [
          { label: 'Dst Port', value: '443 (HTTPS)', hex: '01 BB', bits: '00000001 10111011' },
          { label: 'Flags', value: '0x002 (SYN)', hex: '02', bits: '00000010' },
        ],
      },
    ],
  },
  {
    no: 3,
    time: '0.0310',
    src: '192.168.1.15',
    dst: '10.10.10.5',
    proto: 'HTTP',
    info: 'GET /login HTTP/1.1 (Unencrypted)',
    layers: [
      {
        name: 'Layer 3 · IPv4',
        colorKey: 'ip',
        fields: [
          { label: 'Dst IP', value: '10.10.10.5', hex: '0A 0A 0A 05', bits: '00001010 00001010 00001010 00000101' },
        ],
      },
      {
        name: 'Layer 4 · TCP',
        colorKey: 'tcp',
        fields: [
          { label: 'Dst Port', value: '80 (HTTP)', hex: '00 50', bits: '00000000 01010000' },
        ],
      },
      {
        name: 'Layer 7 · HTTP Cleartext',
        colorKey: 'payload',
        fields: [
          { label: 'Request Line', value: 'GET /login HTTP/1.1', hex: '47 45 54 20 2F 6C 6F 67 69 6E', bits: '01000111 01000101 ...' },
        ],
      },
    ],
  },
];

export const PacketInspectorPage: React.FC = () => {
  const [selectedPktIdx, setSelectedPktIdx] = useState(0);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'Layer 2 · Ethernet II': true,
    'Layer 3 · IPv4': true,
    'Layer 4 · UDP': true,
    'Layer 4 · TCP': true,
    'Layer 7 · DNS Query': true,
    'Layer 7 · HTTP Cleartext': true,
  });
  const [selectedField, setSelectedField] = useState(CAPTURED_PACKETS[0].layers[1].fields[0]);

  const pkt = CAPTURED_PACKETS[selectedPktIdx];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Packet Inspector (Mini-Wireshark)</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Click any packet row, expand its color-coded layers, and click a field to highlight its synced Bits & Hex.
        </p>
      </div>

      {/* Packet List */}
      <div className="rounded-2xl bg-[#11182E] border border-white/10 overflow-hidden">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 bg-[#0A0F1F]">
              <th className="px-4 py-2.5">No.</th>
              <th className="px-4 py-2.5">Time</th>
              <th className="px-4 py-2.5">Source</th>
              <th className="px-4 py-2.5">Destination</th>
              <th className="px-4 py-2.5">Protocol</th>
              <th className="px-4 py-2.5">Info</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {CAPTURED_PACKETS.map((p, idx) => (
              <tr
                key={p.no}
                onClick={() => {
                  setSelectedPktIdx(idx);
                  setSelectedField(p.layers[0].fields[0]);
                }}
                className={`cursor-pointer transition-colors ${
                  idx === selectedPktIdx ? 'bg-[#00E5FF]/15 text-white' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <td className="px-4 py-2.5">{p.no}</td>
                <td className="px-4 py-2.5">{p.time}</td>
                <td className="px-4 py-2.5">{p.src}</td>
                <td className="px-4 py-2.5">{p.dst}</td>
                <td className="px-4 py-2.5 text-[#00E5FF] font-semibold">{p.proto}</td>
                <td className="px-4 py-2.5">{p.info}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Header Tree + Synced Bits/Hex */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 rounded-2xl bg-[#11182E] border border-white/10 p-4 space-y-3">
          <div className="text-xs font-mono text-slate-400">Expandable Layered Header Tree</div>
          {pkt.layers.map((layer) => {
            const isOpen = Boolean(expanded[layer.name]);
            const color = STORY_COLORS.headers[layer.colorKey];
            return (
              <div
                key={layer.name}
                className="rounded-xl bg-[#0A0F1F] border overflow-hidden"
                style={{ borderColor: `${color}55` }}
              >
                <button
                  type="button"
                  onClick={() => setExpanded((e) => ({ ...e, [layer.name]: !isOpen }))}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-mono font-semibold cursor-pointer"
                  style={{ color }}
                >
                  <span>{layer.name}</span>
                  {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                {isOpen && (
                  <div className="px-3.5 pb-3 space-y-1.5">
                    {layer.fields.map((f) => (
                      <button
                        key={f.label}
                        type="button"
                        onClick={() => setSelectedField(f)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono flex justify-between gap-2 cursor-pointer ${
                          selectedField.label === f.label && selectedField.value === f.value
                            ? 'bg-[#00E5FF]/20 border border-[#00E5FF] text-white'
                            : 'bg-[#11182E] border border-white/10 text-slate-300'
                        }`}
                      >
                        <span className="text-slate-400">{f.label}:</span>
                        <span className="font-semibold">{f.value}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#11182E] border border-[#00E5FF]/40 p-5 space-y-4 font-mono">
          <div className="flex items-center gap-2 text-xs text-[#00E5FF]">
            <Binary className="w-4 h-4" />
            <span>Synced Bits & Hex Inspector</span>
          </div>
          <div className="text-xs text-slate-300">
            Selected Field: <strong className="text-white">{selectedField.label}</strong> ({selectedField.value})
          </div>
          <div className="p-3 rounded-xl bg-[#0A0F1F] border border-white/10 space-y-1">
            <div className="text-[11px] text-slate-400">Hexadecimal Bytes</div>
            <div className="text-sm text-[#8B5CF6] break-all">{selectedField.hex}</div>
          </div>
          <div className="p-3 rounded-xl bg-[#0A0F1F] border border-white/10 space-y-1">
            <div className="text-[11px] text-slate-400">Binary Bits</div>
            <div className="text-xs text-[#39FF14] break-all">{selectedField.bits}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
