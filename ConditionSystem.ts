export type ConditionType = 'rout' | 'seize' | 'defeat_boss' | 'survive_turns' | 'escape' | 'loss_unit_dies'

export interface Condition {
  type: ConditionType
  refId?: string
  turns?: number
}

export type ConditionResult = 'none' | 'victory' | 'defeat'

export interface GameState {
  playerUnits: { id: string; hp: number; cell: { col: number; row: number } }[]
  enemyUnits: { id: string; hp: number; cell: { col: number; row: number } }[]
  allyUnits: { id: string; hp: number }[]
  currentTurn: number
  seizedTiles: { col: number; row: number }[]
  escapedUnitIds: string[]
  flags: Record<string, boolean>
}

export function checkConditions(
  winConditions: Condition[],
  lossConditions: Condition[],
  state: GameState
): ConditionResult {
  // Check loss first
  for (const cond of lossConditions) {
    if (checkSingle(cond, state, false)) return 'defeat'
  }
  // Check win
  for (const cond of winConditions) {
    if (checkSingle(cond, state, true)) return 'victory'
  }
  return 'none'
}

function checkSingle(cond: Condition, state: GameState, isWin: boolean): boolean {
  switch (cond.type) {
    case 'rout':
      return state.enemyUnits.filter((u) => u.hp > 0).length === 0
    case 'defeat_boss':
      return state.enemyUnits.find((u) => u.id === cond.refId)?.hp === 0
    case 'seize':
      return state.seizedTiles.some(
        (t) => state.playerUnits.some((u) => u.cell.col === t.col && u.cell.row === t.row && u.hp > 0)
      )
    case 'survive_turns':
      return state.currentTurn > (cond.turns ?? 10)
    case 'escape':
      return (cond.refId ? state.escapedUnitIds.includes(cond.refId) : state.escapedUnitIds.length > 0)
    case 'loss_unit_dies':
      return !!(cond.refId && state.playerUnits.find((u) => u.id === cond.refId)?.hp === 0)
    default:
      return false
  }
}
