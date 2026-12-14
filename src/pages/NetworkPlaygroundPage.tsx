import React, { useCallback, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
  Node,
} from '@xyflow/react';
import { Play, Plus, RotateCcw } from 'lucide-react';
import { LiveTable } from '../components/visuals/LiveTable';

const INITIAL_NODES: Node[] = [
  {
    id: 'pc1',
    position: { x: 60, y: 120 },
    data: { label: 'PC-A (192.168.1.10)' },
    style: { background: '#11182E', color: '#E2E8F0', border: '1px solid #00E5FF', borderRadius: 12, padding: 10, fontSize: 12, fontFamily: 'JetBrains Mono' },
  },
  {
    id: 'sw1',
    position: { x: 280, y: 120 },
    data: { label: 'Switch (L2 MAC)' },
    style: { background: '#11182E', color: '#E2E8F0', border: '1px solid #60A5FA', borderRadius: 12, padding: 10, fontSize: 12, fontFamily: 'JetBrains Mono' },
  },
  {
    id: 'rtr1',
    position: { x: 500, y: 120 },
    data: { label: 'Router / NAT (192.168.1.1)' },
    style: { background: '#11182E', color: '#E2E8F0', border: '1px solid #F59E0B', borderRadius: 12, padding: 10, fontSize: 12, fontFamily: 'JetBrains Mono' },
  },
  {
    id: 'srv1',
    position: { x: 740, y: 120 },
    data: { label: 'Web Server (10.0.5.50:443)' },
    style: { background: '#11182E', color: '#E2E8F0', border: '1px solid #39FF14', borderRadius: 12, padding: 10, fontSize: 12, fontFamily: 'JetBrains Mono' },
  },
];

const INITIAL_EDGES: Edge[] = [
  { id: 'e1-2', source: 'pc1', target: 'sw1', animated: false, style: { stroke: '#475569', strokeWidth: 2 } },
  { id: 'e2-3', source: 'sw1', target: 'rtr1', animated: false, style: { stroke: '#475569', strokeWidth: 2 } },
  { id: 'e3-4', source: 'rtr1', target: 'srv1', animated: false, style: { stroke: '#475569', strokeWidth: 2 } },
];

export const NetworkPlaygroundPage: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);
  const [hopIndex, setHopIndex] = useState<number>(-1);

  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((eds) =>
        addEdge({ ...params, style: { stroke: '#00E5FF', strokeWidth: 2 } }, eds)
      ),
    [setEdges]
  );

  const addDevice = (kind: 'PC' | 'Switch' | 'Router' | 'Firewall' | 'Server') => {
    const id = `${kind.toLowerCase()}-${Date.now().toString().slice(-4)}`;
    const color =
      kind === 'Firewall'
        ? '#FF4D6A'
        : kind === 'Router'
        ? '#F59E0B'
        : kind === 'Server'
        ? '#39FF14'
        : '#00E5FF';
    const nextNode: Node = {
      id,
      position: { x: 140 + ((nodes.length * 70) % 450), y: 240 + ((nodes.length * 30) % 100) },
      data: { label: `${kind} (${nodes.length + 1})` },
      style: {
        background: '#11182E',
        color: '#E2E8F0',
        border: `1px solid ${color}`,
        borderRadius: 12,
        padding: 10,
        fontSize: 12,
        fontFamily: 'JetBrains Mono',
      },
    };
    setNodes((nds) => [...nds, nextNode]);
  };

  const runHopSimulation = () => {
    setHopIndex(0);
    setEdges((eds) =>
      eds.map((e) => ({ ...e, animated: true, style: { stroke: '#00E5FF', strokeWidth: 2.5 } }))
    );
    window.setTimeout(() => setHopIndex(1), 900);
    window.setTimeout(() => setHopIndex(2), 1800);
    window.setTimeout(() => setHopIndex(3), 2700);
  };

  const resetCanvas = () => {
    setNodes(INITIAL_NODES);
    setEdges(INITIAL_EDGES);
    setHopIndex(-1);
  };

  const hopCaptions = [
    'Hop 1: PC-A wraps HTTP inside TCP -> IP (Dst 10.0.5.50) -> Ethernet (Dst MAC Router) and sends to Switch.',
    'Hop 2: Switch reads Destination MAC, updates its MAC Table, and forwards cleanly to Router.',
    'Hop 3: Router removes old Ethernet header, applies NAT, decrements TTL (64->63), and forwards to Web Server.',
    'Hop 4: Web Server unwraps headers and sends HTTPS 200 OK back!',
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Network Playground</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Drag devices, connect ports, and simulate hop-by-hop packet delivery with live tables.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['PC', 'Switch', 'Router', 'Firewall', 'Server'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => addDevice(k)}
              className="px-3 py-1.5 rounded-lg bg-[#11182E] border border-white/15 hover:border-[#00E5FF]/50 text-xs text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span>{k}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={runHopSimulation}
            className="px-4 py-1.5 rounded-lg bg-[#00E5FF] text-[#0A0F1F] font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Send Packet</span>
          </button>
          <button
            type="button"
            onClick={resetCanvas}
            className="p-2 rounded-lg bg-[#11182E] border border-white/15 text-slate-300 hover:text-white cursor-pointer"
            aria-label="Reset playground"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 h-[440px] rounded-2xl bg-[#0A0F1F] border border-white/15 overflow-hidden">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
          >
            <Background color="#1E293B" gap={24} />
            <Controls />
          </ReactFlow>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-xl bg-[#11182E] border border-white/10 p-4 space-y-2">
            <div className="text-xs font-mono text-[#00E5FF]">Hop-by-Hop Trace</div>
            <p className="text-xs text-slate-200 leading-relaxed">
              {hopIndex >= 0
                ? hopCaptions[hopIndex]
                : 'Click "Send Packet" to animate Pakit traveling across your custom topology.'}
            </p>
          </div>

          <LiveTable
            title="Live Switch MAC & Router Table"
            headers={['Device', 'Address / Route', 'State']}
            rows={[
              { col1: 'PC-A', col2: 'AA:11:22:01', col3: hopIndex >= 0 ? 'Active' : 'Idle', highlight: hopIndex === 0, status: 'info' },
              { col1: 'Switch', col2: 'Port 1 -> AA:11', col3: hopIndex >= 1 ? 'Learned' : 'Waiting', highlight: hopIndex === 1, status: 'safe' },
              { col1: 'Router', col2: '10.0.5.0/24 -> WAN', col3: hopIndex >= 2 ? 'TTL 63' : 'Ready', highlight: hopIndex === 2, status: 'warning' },
              { col1: 'Server', col2: '10.0.5.50:443', col3: hopIndex >= 3 ? '200 OK' : 'Listen', highlight: hopIndex === 3, status: 'safe' },
            ]}
          />
        </div>
      </div>
    </div>
  );
};
