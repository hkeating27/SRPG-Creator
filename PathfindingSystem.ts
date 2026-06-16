import { GridCell, cellKey, getNeighbors } from './GridSystem'

export interface PathNode {
  cell: GridCell
  g: number  // cost from start
  h: number  // heuristic to end
  parent: PathNode | null
}

type CostFn = (col: number, row: number) => number  // returns Infinity for impassable

// BFS reachability (for movement range highlight)
export function getReachableCells(
  start: GridCell,
  maxCost: number,
  cols: number,
  rows: number,
  costFn: CostFn,
  occupiedKeys: Set<string> = new Set()
): Map<string, number> {
  const visited = new Map<string, number>()
  visited.set(cellKey(start.col, start.row), 0)
  const queue: [GridCell, number][] = [[start, 0]]

  while (queue.length) {
    const [cell, cost] = queue.shift()!
    for (const neighbor of getNeighbors(cell, cols, rows)) {
      const key = cellKey(neighbor.col, neighbor.row)
      const moveCost = costFn(neighbor.col, neighbor.row)
      const newCost = cost + moveCost
      if (moveCost === Infinity || newCost > maxCost) continue
      if (visited.has(key) && visited.get(key)! <= newCost) continue
      if (occupiedKeys.has(key)) continue
      visited.set(key, newCost)
      queue.push([neighbor, newCost])
    }
  }

  visited.delete(cellKey(start.col, start.row))
  return visited
}

// A* pathfinding
export function findPath(
  start: GridCell,
  end: GridCell,
  cols: number,
  rows: number,
  costFn: CostFn
): GridCell[] {
  const h = (c: GridCell) => Math.abs(c.col - end.col) + Math.abs(c.row - end.row)
  const open: PathNode[] = [{ cell: start, g: 0, h: h(start), parent: null }]
  const closed = new Map<string, PathNode>()

  while (open.length) {
    open.sort((a, b) => (a.g + a.h) - (b.g + b.h))
    const current = open.shift()!
    const key = cellKey(current.cell.col, current.cell.row)

    if (current.cell.col === end.col && current.cell.row === end.row) {
      const path: GridCell[] = []
      let node: PathNode | null = current
      while (node) { path.unshift(node.cell); node = node.parent }
      return path
    }

    closed.set(key, current)

    for (const neighbor of getNeighbors(current.cell, cols, rows)) {
      const nKey = cellKey(neighbor.col, neighbor.row)
      if (closed.has(nKey)) continue
      const moveCost = costFn(neighbor.col, neighbor.row)
      if (moveCost === Infinity) continue
      const g = current.g + moveCost
      const existing = open.find((n) => cellKey(n.cell.col, n.cell.row) === nKey)
      if (existing && existing.g <= g) continue
      if (existing) open.splice(open.indexOf(existing), 1)
      open.push({ cell: neighbor, g, h: h(neighbor), parent: current })
    }
  }

  return []  // no path found
}
