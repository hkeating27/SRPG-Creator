import { GridCell } from './GridSystem'

export type MovType = 'infantry' | 'armored' | 'cavalry' | 'flying'

const BASE_TERRAIN_COSTS: Record<number, Partial<Record<MovType, number>>> = {
  0: {},                                          // grass: 1 for all
  1: {},                                          // light grass: 1 for all
  2: { armored: 2, cavalry: 2 },                  // dirt
  3: { infantry: 3, armored: Infinity, cavalry: Infinity },  // water
  4: { infantry: 2, armored: 3, cavalry: 3 },     // forest
  5: { infantry: 4, armored: 5, cavalry: Infinity }, // mountain
  6: {},                                           // road: 1 for all
  7: { armored: 2, cavalry: 2 },                  // sand
  8: {},                                           // castle floor
  9: { armored: 2, cavalry: 2 },                  // ruins
}

export function getMoveCost(tileIndex: number, movType: MovType): number {
  if (tileIndex < 0) return Infinity
  const costs = BASE_TERRAIN_COSTS[tileIndex] ?? {}
  return movType === 'flying' ? 1 : (costs[movType] ?? 1)
}

export function buildCostFn(
  groundTiles: number[][],
  movType: MovType,
  terrainOverrides: { tileIndex: number; moveCost: Record<MovType, number> }[]
): (col: number, row: number) => number {
  return (col: number, row: number) => {
    const tileIdx = groundTiles[row]?.[col] ?? -1
    if (tileIdx < 0) return Infinity
    const override = terrainOverrides.find((t) => t.tileIndex === tileIdx)
    if (override) return override.moveCost[movType] ?? 1
    return getMoveCost(tileIdx, movType)
  }
}
