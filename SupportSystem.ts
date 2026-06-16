const SUPPORT_STAT_BONUSES: Record<string, { hit: number; avoid: number; crit: number; critAvoid: number; atk: number; def: number }> = {
  C: { hit: 5,  avoid: 2,  crit: 2,  critAvoid: 2,  atk: 0, def: 0 },
  B: { hit: 10, avoid: 5,  crit: 5,  critAvoid: 5,  atk: 1, def: 1 },
  A: { hit: 15, avoid: 10, crit: 10, critAvoid: 10, atk: 2, def: 2 },
  S: { hit: 20, avoid: 15, crit: 15, critAvoid: 15, atk: 3, def: 3 },
}

export interface SupportState {
  characterId: string
  partnerId: string
  rank: string  // 'C' | 'B' | 'A' | 'S'
  points: number
}

export const RANK_THRESHOLDS: Record<string, number> = { C: 40, B: 80, A: 120, S: 160 }
const RANK_ORDER = ['', 'C', 'B', 'A', 'S']

export function addSupportPoints(state: SupportState, points: number): SupportState {
  const newPoints = state.points + points
  const maxRankIdx = RANK_ORDER.indexOf('A')  // max is S for S-rank pairs, A otherwise
  let rank = state.rank
  for (const [r, threshold] of Object.entries(RANK_THRESHOLDS)) {
    const idx = RANK_ORDER.indexOf(r)
    if (idx <= maxRankIdx && newPoints >= threshold && RANK_ORDER.indexOf(rank) < idx) {
      rank = r
    }
  }
  return { ...state, points: newPoints, rank }
}

export function getSupportBonus(rank: string) {
  return SUPPORT_STAT_BONUSES[rank] ?? { hit: 0, avoid: 0, crit: 0, critAvoid: 0, atk: 0, def: 0 }
}

export function isAdjacent(a: { col: number; row: number }, b: { col: number; row: number }): boolean {
  return Math.abs(a.col - b.col) + Math.abs(a.row - b.row) === 1
}
