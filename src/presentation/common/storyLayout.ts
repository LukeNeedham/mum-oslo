import type { StoryPage } from '@/domain/model/StoryPage'
import { layoutBlocks, type PlacedRow } from '@/presentation/common/wrapText'

/** The coordinates of a storybook page. The SVG and the button laid over its speaker icon both read these, so they line up. */
export const storyLayout = {
  width: 1200,
  height: 1500,
  band: { x: 40, y: 40, width: 1120, radius: 36 },
  textX: 600,
  /** The loudspeaker icon sits right after the Norwegian phrase: its radius, and the gap between text and icon. */
  icon: { radius: 40, gap: 26 },
  /** The QR code (print) takes this corner. */
  qr: { x: 930, y: 1240, size: 220 },
}

/** A box of the page as percentages of the viewBox, to place an HTML element over the SVG. */
export function overlayStyle(box: { x: number; y: number; size: number }) {
  return {
    left: `${(box.x / storyLayout.width) * 100}%`,
    top: `${(box.y / storyLayout.height) * 100}%`,
    width: `${(box.size / storyLayout.width) * 100}%`,
    height: `${(box.size / storyLayout.height) * 100}%`,
  }
}

const norwegianSize = 62
// What a character of the bold italic serif takes, as a share of its size. The last Norwegian row is spaced out (or tightened) to exactly the
// width this gives (`textLength`), so the icon next to it lands in the same place whatever font the device falls back to.
const norwegianCharWidth = 0.5

export interface PageRow extends PlacedRow {
  x: number
  /** Set on the row that carries the icon: the exact width it is drawn at. */
  textLength?: number
  anchor: 'middle' | 'start'
}

export interface PageLayout {
  narration: PageRow[]
  norwegian: PageRow[]
  english: PageRow[]
  bandHeight: number
  /** Centre and radius of the loudspeaker icon (web only). */
  icon: { cx: number; cy: number; radius: number } | null
}

/**
 * Where everything on a page goes. The icon is in the same row as the end of the Norwegian phrase, and the two are centred
 * together as one group. Pure, so the SVG and the button laid over the icon both use it and cannot disagree.
 */
export function layoutPage(page: StoryPage, withIcon: boolean): PageLayout {
  const { band, textX, icon: iconSize } = storyLayout
  const { rows, bottom } = layoutBlocks(
    [
      ...page.lines.map((text, index) => ({
        text,
        maxChars: 50,
        size: 45,
        gapBefore: index === 0 ? 0 : 10,
      })),
      { text: page.norwegian, maxChars: 27, size: norwegianSize, gapBefore: 36 },
      { text: page.english, maxChars: 38, size: 40, gapBefore: 14 },
    ],
    band.y + 78,
  )
  const centred = (row: PlacedRow): PageRow => ({ ...row, x: textX, anchor: 'middle' })
  const narration = rows.slice(0, page.lines.length).flat().map(centred)
  const english = rows[page.lines.length + 1].map(centred)
  let norwegian = rows[page.lines.length].map(centred)
  let icon: PageLayout['icon'] = null

  if (withIcon) {
    const last = norwegian[norwegian.length - 1]
    const textLength = last.row.length * norwegianSize * norwegianCharWidth
    const groupWidth = textLength + iconSize.gap + iconSize.radius * 2
    const left = textX - groupWidth / 2
    norwegian = [...norwegian.slice(0, -1), { ...last, x: left, anchor: 'start', textLength }]
    icon = {
      cx: left + textLength + iconSize.gap + iconSize.radius,
      cy: last.y - norwegianSize * 0.3,
      radius: iconSize.radius,
    }
  }
  return { narration, norwegian, english, bandHeight: bottom - band.y - 2, icon }
}
