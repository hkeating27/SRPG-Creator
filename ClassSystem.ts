export interface ClassDef {
  id: string
  name: string
  promotesTo: string[]
  statBonusOnPromotion: Partial<Record<string, number>>
  statCaps: Record<string, number>
}

export function canPromote(classId: string, classes: ClassDef[]): string[] {
  return classes.find((c) => c.id === classId)?.promotesTo ?? []
}

export function applyPromotion(
  character: Record<string, any>,
  newClassId: string,
  classes: ClassDef[]
): Record<string, any> {
  const cls = classes.find((c) => c.id === newClassId)
  if (!cls) return character

  const bonuses = cls.statBonusOnPromotion
  const stats = { ...character.baseStats }
  for (const [key, val] of Object.entries(bonuses)) {
    if (typeof val === 'number') {
      stats[key] = Math.min(cls.statCaps[key] ?? 999, (stats[key] ?? 0) + val)
    }
  }

  return { ...character, classId: newClassId, baseStats: stats, level: 1 }
}
