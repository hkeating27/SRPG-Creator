// Weapon triangle: sword > axe > lance > sword; anima > light > dark > anima
const WEAPON_ADVANTAGE: Record<string, string> = {
  sword: 'axe', axe: 'lance', lance: 'sword',
  anima: 'dark', dark: 'light', light: 'anima',
}
const WEAPON_DISADVANTAGE: Record<string, string> = {
  axe: 'sword', lance: 'axe', sword: 'lance',
  dark: 'anima', light: 'dark', anima: 'light',
}

export function getWeaponTriangleBonus(attackerWeaponType: string, defenderWeaponType: string): { hit: number; atk: number } {
  if (WEAPON_ADVANTAGE[attackerWeaponType] === defenderWeaponType) return { hit: 15, atk: 1 }
  if (WEAPON_DISADVANTAGE[attackerWeaponType] === defenderWeaponType) return { hit: -15, atk: -1 }
  return { hit: 0, atk: 0 }
}

export interface CombatStats {
  name: string
  hp: number; maxHp: number
  str: number; mag: number; skl: number; spd: number; lck: number; def: number; res: number
  weaponType: string; might: number; hit: number; crit: number; weight: number
  isMagic: boolean
  terrainDefBonus: number; terrainAvoBonus: number
}

export interface CombatResult {
  attackerAtk: number; attackerHit: number; attackerCrit: number
  defenderAtk: number; defenderHit: number; defenderCrit: number
  attackerDamage: number; attackerDamageCrit: number
  defenderDamage: number; defenderDamageCrit: number
  attackerDoubles: boolean; defenderDoubles: boolean
}

export function calculateCombat(atk: CombatStats, def: CombatStats): CombatResult {
  const tri = getWeaponTriangleBonus(atk.weaponType, def.weaponType)

  const atkAtk = Math.max(0, (atk.isMagic ? atk.mag : atk.str) + atk.might + tri.atk - (atk.isMagic ? def.res : def.def) - def.terrainDefBonus)
  const defAtk = Math.max(0, (def.isMagic ? def.mag : def.str) + def.might - (def.isMagic ? atk.res : atk.def))

  const atkHit = clamp(atk.skl * 2 + atk.lck / 2 + atk.hit + tri.hit - (def.spd * 2 + def.lck / 2) - def.terrainAvoBonus, 0, 100)
  const defHit = clamp(def.skl * 2 + def.lck / 2 + def.hit - (atk.spd * 2 + atk.lck / 2), 0, 100)

  const atkCrit = clamp(atk.skl / 2 + atk.crit - def.lck / 2, 0, 100)
  const defCrit = clamp(def.skl / 2 + def.crit - atk.lck / 2, 0, 100)

  const atkDoubles = atk.spd - def.spd >= 4
  const defDoubles = def.spd - atk.spd >= 4

  return {
    attackerAtk: atkAtk, attackerHit: Math.round(atkHit), attackerCrit: Math.round(atkCrit),
    defenderAtk: defAtk, defenderHit: Math.round(defHit), defenderCrit: Math.round(defCrit),
    attackerDamage: atkAtk, attackerDamageCrit: atkAtk * 3,
    defenderDamage: defAtk, defenderDamageCrit: defAtk * 3,
    attackerDoubles: atkDoubles, defenderDoubles: defDoubles,
  }
}

export function rollHit(hitRate: number): boolean {
  // Two-number RNG (FE-style — less swingy than pure random)
  const r1 = Math.random() * 100
  const r2 = Math.random() * 100
  return (r1 + r2) / 2 < hitRate
}

export function rollCrit(critRate: number): boolean {
  return Math.random() * 100 < critRate
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val))
}
