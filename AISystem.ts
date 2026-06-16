import { GridCell, manhattanDistance } from './GridSystem'
import { getReachableCells, findPath } from './PathfindingSystem'

export interface AIUnit {
  id: string
  cell: GridCell
  mov: number
  attackRangeMin: number
  attackRangeMax: number
  team: 'enemy' | 'ally'
  hp: number
  str: number
}

export interface AITarget {
  id: string
  cell: GridCell
  team: 'player' | 'enemy' | 'ally'
  hp: number
  def: number
}

export interface AIAction {
  unitId: string
  moveTo: GridCell
  attackTarget: string | null  // target unit id
}

export function computeEnemyActions(
  enemies: AIUnit[],
  players: AITarget[],
  cols: number,
  rows: number,
  costFn: (col: number, row: number) => number,
  aggroRange = 5
): AIAction[] {
  const occupied = new Set(
    [...enemies.map((u) => `${u.cell.col},${u.cell.row}`), ...players.map((u) => `${u.cell.col},${u.cell.row}`)]
  )

  return enemies.map((enemy) => {
    // Find player units in aggro range
    const inRange = players.filter(
      (p) => manhattanDistance(enemy.cell, p.cell) <= aggroRange
    )

    if (inRange.length === 0) {
      // No targets in aggro range — stay put
      return { unitId: enemy.id, moveTo: enemy.cell, attackTarget: null }
    }

    // Priority: lowest HP target within reach
    const priorityTarget = [...inRange].sort((a, b) => a.hp - b.hp)[0]
    const reachable = getReachableCells(enemy.cell, enemy.mov, cols, rows, costFn, occupied)

    // Find best cell adjacent to target
    let bestCell = enemy.cell
    let bestDist = manhattanDistance(enemy.cell, priorityTarget.cell)

    for (const [key, _cost] of reachable) {
      const [c, r] = key.split(',').map(Number)
      const dist = manhattanDistance({ col: c, row: r }, priorityTarget.cell)
      if (dist < bestDist) {
        bestDist = dist
        bestCell = { col: c, row: r }
      }
    }

    // Can we attack from bestCell?
    const distToTarget = manhattanDistance(bestCell, priorityTarget.cell)
    const canAttack = distToTarget >= enemy.attackRangeMin && distToTarget <= enemy.attackRangeMax

    return {
      unitId: enemy.id,
      moveTo: bestCell,
      attackTarget: canAttack ? priorityTarget.id : null,
    }
  })
}
