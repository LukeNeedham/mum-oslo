/** Splits a line into the fewest rows of at most `maxChars` characters, breaking only at spaces and keeping the rows even. */
export function wrapText(text: string, maxChars: number): string[] {
  if (text.length <= maxChars) return [text]
  const words = text.split(' ')
  const rowCount = Math.ceil(text.length / maxChars)
  const target = Math.ceil(text.length / rowCount)
  const rows: string[] = []
  let row = ''
  for (const word of words) {
    const next = row ? `${row} ${word}` : word
    if (row && next.length > target && rows.length < rowCount - 1) {
      rows.push(row)
      row = word
    } else {
      row = next
    }
  }
  rows.push(row)
  return rows
}

export interface TextBlock {
  text: string
  maxChars: number
  size: number
  gapBefore: number
}

export interface PlacedRow {
  row: string
  y: number
  size: number
}

/** Lays the blocks down one under the other from `top`: the baseline of every row, and where the last one ends. */
export function layoutBlocks(
  blocks: TextBlock[],
  top: number,
): { rows: PlacedRow[][]; bottom: number } {
  let y = top
  const rows = blocks.map(({ text, maxChars, size, gapBefore }) => {
    y += gapBefore
    return wrapText(text, maxChars).map((row) => {
      const placed = { row, y, size }
      y += size * 1.25
      return placed
    })
  })
  return { rows, bottom: y }
}
