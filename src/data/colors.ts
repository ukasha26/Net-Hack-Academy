export const STORY_COLORS = {
  dataPacket: '#00E5FF',
  encrypted: '#8B5CF6',
  safe: '#39FF14',
  danger: '#FF4D6A',
  warning: '#F59E0B',
  headers: {
    ethernet: '#60A5FA',
    ip: '#2DD4BF',
    tcp: '#FB923C',
    payload: '#F8FAFC',
  },
} as const;

export const LEVELS = [
  { name: 'Script Kiddie', minXp: 0, maxXp: 499, color: '#00E5FF' },
  { name: 'Packet Sniffer', minXp: 500, maxXp: 1499, color: '#8B5CF6' },
  { name: 'Network Ninja', minXp: 1500, maxXp: 2999, color: '#F59E0B' },
  { name: 'Cyber Warrior', minXp: 3000, maxXp: 99999, color: '#39FF14' },
] as const;

export function getLevelForXp(xp: number) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXp) {
      return { ...LEVELS[i], index: i };
    }
  }
  return { ...LEVELS[0], index: 0 };
}
