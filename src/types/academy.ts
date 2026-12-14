export type DepthLevel = 'asaan' | 'normal' | 'deep';
export type TheoryLanguage = 'roman' | 'english' | 'both';
export type SkillTrack = 'beginner' | 'intermediate' | 'advanced';

export interface GlossaryTerm {
  id: string;
  term: string;
  aliases?: string[];
  romanUrdu: string;
  english: string;
  analogy: string;
  category: 'Foundations' | 'Addressing' | 'Protocols' | 'Devices' | 'Security' | 'Tools';
  miniAnimType:
    | 'bit-flip'
    | 'packet-move'
    | 'mac-tag'
    | 'ip-house'
    | 'port-door'
    | 'handshake'
    | 'firewall-guard'
    | 'dns-lookup'
    | 'encryption-lock'
    | 'subnet-slice'
    | 'router-chowk'
    | 'arp-shout'
    | 'ddos-rain'
    | 'tunnel-vpn';
}

export interface AnimationTableRow {
  col1: string;
  col2: string;
  col3?: string;
  highlight?: boolean;
  status?: 'safe' | 'warning' | 'danger' | 'info';
}

export interface AnimationStep {
  id: string;
  checkpoint: string;
  captionRoman: string;
  captionEnglish: string;
  asaanCaption?: string;
  explainTitle: string;
  explainBody: string;
  focusNodeId?: string;
  activePacket?: {
    from: string;
    to: string;
    label: string;
    encrypted?: boolean;
    danger?: boolean;
    ttl?: number;
    srcIp?: string;
    dstIp?: string;
    srcPort?: number;
    dstPort?: number;
    protocol?: 'Ethernet' | 'IP' | 'TCP' | 'UDP' | 'HTTP' | 'TLS' | 'ICMP' | 'ARP' | 'DNS' | 'RAW';
    hexSnippet?: string;
    bitsSnippet?: string;
  };
  tableUpdate?: {
    title: string;
    headers: string[];
    rows: AnimationTableRow[];
  };
}

export type SceneKind =
  | 'computer-anatomy'
  | 'bit-lamps'
  | 'hex-converter'
  | 'ascii-bits'
  | 'cable-signal'
  | 'undersea-globe'
  | 'network-zoom'
  | 'client-server-p2p'
  | 'packet-split'
  | 'pipe-latency'
  | 'journey-click'
  | 'osi-layers'
  | 'encapsulation'
  | 'hub-switch-router'
  | 'subnet-cutter'
  | 'dhcp-dora'
  | 'dns-tree'
  | 'nat-table'
  | 'tcp-handshake'
  | 'http-tls'
  | 'topology-mesh'
  | 'routing-hop'
  | 'vlan-trunk'
  | 'firewall-rules'
  | 'vpn-onion'
  | 'wifi-waves'
  | 'mitm-arp'
  | 'ddos-flood'
  | 'kill-chain'
  | 'nmap-scan'
  | 'incident-soc'
  | 'defense-castle';

export interface LessonAnimationConfig {
  sceneKind: SceneKind;
  analogySceneTitle: string;
  analogySceneSubtitle: string;
  analogyNodes: { id: string; label: string; metaphor: string; icon: 'house' | 'dak' | 'chowkidar' | 'darwaza' | 'road' | 'server' | 'globe' | 'device'; x: number; y: number }[];
  techNodes: { id: string; label: string; role: string; icon: 'pc' | 'router' | 'switch' | 'hub' | 'firewall' | 'dns' | 'server' | 'cloud' | 'attacker'; x: number; y: number }[];
  steps: AnimationStep[];
  breakItEffect: {
    buttonLabel: string;
    failureTitle: string;
    failureRoman: string;
    failureEnglish: string;
    brokenNodeId: string;
    visualType: 'cable-cut' | 'wrong-ip' | 'blocked-port' | 'loop-storm' | 'spoof-arp' | 'packet-drop';
  };
  deepDiveData: {
    headerLayers: { name: string; colorKey: 'ethernet' | 'ip' | 'tcp' | 'payload'; fields: { label: string; value: string; bits: string; hex: string }[] }[];
    formulaNote?: string;
  };
}

export type LabKind =
  | 'bit-flipper'
  | 'hex-decoder'
  | 'ascii-encoder'
  | 'terminal-basics'
  | 'osi-matcher'
  | 'header-builder'
  | 'troubleshoot-layer'
  | 'switch-mac-lab'
  | 'subnet-calculator'
  | 'ip-assigner'
  | 'tcp-udp-race'
  | 'port-map'
  | 'port-scanner'
  | 'http-builder'
  | 'topology-builder'
  | 'routing-editor'
  | 'firewall-builder'
  | 'wifi-signal'
  | 'mitm-spotter'
  | 'ddos-mitigator'
  | 'osint-recon'
  | 'wireshark-filter'
  | 'soc-triage';

export interface QuickCheckQuestion {
  id: string;
  format: 'predict' | 'fix-diagram' | 'order' | 'choice';
  promptRoman: string;
  promptEnglish: string;
  options: string[];
  correctAnswer: string | string[];
  explanationRoman: string;
  explanationEnglish: string;
}

export interface MicroLesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  subtitleRoman: string;
  durationMin: number;
  xpReward: number;
  hook: {
    questionRoman: string;
    questionEnglish: string;
    scenario: string;
  };
  analogy: {
    metaphorTitle: string;
    metaphorRoman: string;
    metaphorEnglish: string;
    mappingPairs: { analogyTerm: string; techTerm: string }[];
  };
  theory: {
    romanUrdu: string[];
    english: string[];
    keyTerms: string[];
  };
  animation: LessonAnimationConfig;
  lab: {
    kind: LabKind;
    title: string;
    instructionRoman: string;
    instructionEnglish: string;
    config?: Record<string, unknown>;
  };
  hackerMindset: {
    attackerRoman: string;
    attackerEnglish: string;
    defenderRoman: string;
    defenderEnglish: string;
  };
  quickChecks: QuickCheckQuestion[];
  recap: {
    summaryLines: [string, string, string];
    cheatSheetTitle: string;
    cheatSheetCode: string;
    visualTag: string;
  };
}

export interface CyberJourneyLink {
  realWorldUse: string;
  jobRoles: string[];
  certifications: string[];
  nextStepNote: string;
}

export interface AcademyModule {
  id: string;
  number: string;
  title: string;
  taglineRoman: string;
  taglineEnglish: string;
  badgeId: string;
  badgeTitle: string;
  conceptMap: { from: string; to: string; label: string }[];
  lessons: MicroLesson[];
  cyberBridge: CyberJourneyLink;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  category: 'module' | 'special';
  iconName: string;
  color: string;
}

export interface RevisionCard {
  id: string;
  lessonId: string;
  moduleId: string;
  title: string;
  frontAnim: SceneKind;
  backSummary: string[];
  cheatCode: string;
  easeBox: number; // 1, 2, 3 for spaced repetition
  nextReviewAt: number;
}
