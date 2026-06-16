export type Phase = 'player' | 'enemy' | 'ally'

export class TurnSystem {
  private phase: Phase = 'player'
  private turnNumber = 1
  private phaseOrder: Phase[] = ['player', 'enemy', 'ally']

  getPhase(): Phase { return this.phase }
  getTurn(): number { return this.turnNumber }

  nextPhase(hasAlly: boolean): Phase {
    const order = hasAlly ? this.phaseOrder : ['player', 'enemy'] as Phase[]
    const idx = order.indexOf(this.phase)
    const nextIdx = (idx + 1) % order.length
    if (nextIdx === 0) this.turnNumber++
    this.phase = order[nextIdx]
    return this.phase
  }

  reset() {
    this.phase = 'player'
    this.turnNumber = 1
  }
}
