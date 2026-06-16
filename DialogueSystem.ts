export interface DialogueNode {
  id: string
  type: 'speech' | 'choice' | 'condition' | 'end'
  characterId?: string
  portrait?: string
  text?: string
  nextNodeId?: string
  choices?: { text: string; nextNodeId: string }[]
  condition?: { flag: string; value: boolean; trueNodeId: string; falseNodeId: string }
}

export interface DialogueScript {
  id: string
  name: string
  startNodeId: string
  nodes: DialogueNode[]
}

export class DialogueSystem {
  private script: DialogueScript | null = null
  private currentNodeId: string | null = null
  private flags: Record<string, boolean> = {}

  load(script: DialogueScript, flags: Record<string, boolean>) {
    this.script = script
    this.currentNodeId = script.startNodeId
    this.flags = flags
  }

  getCurrentNode(): DialogueNode | null {
    if (!this.script || !this.currentNodeId) return null
    return this.script.nodes.find((n) => n.id === this.currentNodeId) ?? null
  }

  isFinished(): boolean {
    const node = this.getCurrentNode()
    return !node || node.type === 'end' || (!node.nextNodeId && node.type !== 'choice' && node.type !== 'condition')
  }

  advance(choiceIndex?: number): DialogueNode | null {
    const node = this.getCurrentNode()
    if (!node) return null

    if (node.type === 'choice' && choiceIndex !== undefined) {
      this.currentNodeId = node.choices?.[choiceIndex]?.nextNodeId ?? null
    } else if (node.type === 'condition') {
      const val = this.flags[node.condition?.flag ?? ''] ?? false
      this.currentNodeId = val === node.condition?.value
        ? (node.condition?.trueNodeId ?? null)
        : (node.condition?.falseNodeId ?? null)
    } else if (node.type === 'end') {
      this.currentNodeId = null
    } else {
      this.currentNodeId = node.nextNodeId ?? null
    }

    return this.getCurrentNode()
  }

  reset() {
    this.script = null
    this.currentNodeId = null
  }
}
