export interface GridCell {
  col: number
  row: number
}

export function cellKey(col: number, row: number): string {
  return `${col},${row}`
}

export function cellsEqual(a: GridCell, b: GridCell): boolean {
  return a.col === b.col && a.row === b.row
}

export function manhattanDistance(a: GridCell, b: GridCell): number {
  return Math.abs(a.col - b.col) + Math.abs(a.row - b.row)
}

export function getNeighbors(cell: GridCell, cols: number, rows: number): GridCell[] {
  const { col, row } = cell
  return [
    { col, row: row - 1 },
    { col, row: row + 1 },
    { col: col - 1, row },
    { col: col + 1, row },
  ].filter((c) => c.col >= 0 && c.col < cols && c.row >= 0 && c.row < rows)
}

export function worldToGrid(x: number, y: number, tileSize: number): GridCell {
  return { col: Math.floor(x / tileSize), row: Math.floor(y / tileSize) }
}

export function gridToWorld(col: number, row: number, tileSize: number): { x: number; y: number } {
  return { x: col * tileSize + tileSize / 2, y: row * tileSize + tileSize / 2 }
}
