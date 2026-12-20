import type { StoryPage } from '@/domain/model/StoryPage'
import { layoutBlocks } from '@/presentation/common/wrapText'
import { storyLayout } from '@/presentation/common/storyLayout'

interface Props {
  page: StoryPage
  /** `web` draws the loudspeaker icon, `print` draws `qr` (or nothing) in the same corner. */
  mode: 'web' | 'print'
  qr?: boolean[][] | null
}

const ink = '#2b1d12'
const accent = '#a3261c'
// Inline styles, because the global CSS of the UI library sets a font on every element and would beat attributes
const font = { fontFamily: "Georgia, 'Times New Roman', serif" }

/** One page as inline SVG: the picture edge to edge, a blurred quiet band, then the text. No hooks, no state. */
export function StorySvg({ page, mode, qr }: Props) {
  const { width, height, band, textX } = storyLayout
  const bandId = `band-${mode}-${page.id}`
  const blurId = `blur-${mode}-${page.id}`

  // Every block is wrapped, so the type can stay large on a phone; the band is as tall as the text needs
  const { rows, bottom } = layoutBlocks(
    [
      ...page.lines.map((text, index) => ({
        text,
        maxChars: 50,
        size: 45,
        gapBefore: index === 0 ? 0 : 10,
      })),
      { text: page.norwegian, maxChars: 27, size: 62, gapBefore: 36 },
      { text: page.english, maxChars: 38, size: 40, gapBefore: 14 },
    ],
    band.y + 78,
  )
  const narration = rows.slice(0, page.lines.length).flat()
  const norwegian = rows[page.lines.length]
  const english = rows[page.lines.length + 1]
  const bandHeight = bottom - band.y - 18

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', width: '100%', height: 'auto' }}
      role="group"
      aria-label={page.scene}
    >
      <defs>
        <filter id={blurId} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <clipPath id={bandId}>
          <rect x={band.x} y={band.y} width={band.width} height={bandHeight} rx={band.radius} />
        </clipPath>
      </defs>
      <image
        href={page.artUrl}
        x="0"
        y="0"
        width={width}
        height={height}
        preserveAspectRatio="xMidYMid slice"
      />
      <g clipPath={`url(#${bandId})`}>
        <image
          href={page.artUrl}
          x="0"
          y="0"
          width={width}
          height={height}
          preserveAspectRatio="xMidYMid slice"
          filter={`url(#${blurId})`}
        />
        <rect
          x={band.x}
          y={band.y}
          width={band.width}
          height={bandHeight}
          fill="#fff8ea"
          fillOpacity="0.74"
        />
      </g>
      <g textAnchor="middle" fill={ink}>
        {narration.map(({ row, y, size }) => (
          <text key={`n${y}`} x={textX} y={y} style={{ ...font, fontSize: size }}>
            {row}
          </text>
        ))}
        {norwegian.map(({ row, y, size }) => (
          <text
            key={`h${y}`}
            x={textX}
            y={y}
            style={{ ...font, fontSize: size, fontWeight: 700, fontStyle: 'italic' }}
            fill={accent}
          >
            {row}
          </text>
        ))}
        {english.map(({ row, y, size }) => (
          <text key={`e${y}`} x={textX} y={y} style={{ ...font, fontSize: size }}>
            {row}
          </text>
        ))}
      </g>
      {page.sign ? (
        <text
          x={page.sign.x}
          y={page.sign.y}
          textAnchor="middle"
          fill="#ffffff"
          stroke="#1b3a2a"
          strokeWidth="10"
          strokeLinejoin="round"
          style={{
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontSize: page.sign.size,
            fontWeight: 700,
            paintOrder: 'stroke',
          }}
        >
          {page.sign.text}
        </text>
      ) : null}
      {mode === 'web' ? <SpeakerIcon /> : qr ? <QrCode modules={qr} /> : null}
    </svg>
  )
}

function SpeakerIcon() {
  const { cx, cy, radius } = storyLayout.corner
  return (
    <g transform={`translate(${cx} ${cy})`} aria-hidden="true">
      <circle r={radius} fill={accent} stroke="#fff8ea" strokeWidth="6" />
      <path d="M-30 -14 h14 l24 -20 v68 l-24 -20 h-14 z" fill="#fff8ea" />
      <path
        d="M24 -20 a28 28 0 0 1 0 40 M36 -34 a46 46 0 0 1 0 68"
        fill="none"
        stroke="#fff8ea"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </g>
  )
}

/** A QR code on a white square: the margin is the quiet zone, four modules wide, so it scans on any picture. */
function QrCode({ modules }: { modules: boolean[][] }) {
  const { x, y, size } = storyLayout.qr
  const margin = 4
  const total = modules.length + margin * 2
  const path = modules
    .flatMap((row, r) => row.map((dark, c) => (dark ? `M${c + margin} ${r + margin}h1v1h-1z` : '')))
    .join('')
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={size}
      viewBox={`0 0 ${total} ${total}`}
      shapeRendering="crispEdges"
    >
      <rect width={total} height={total} fill="#ffffff" />
      <path d={path} fill="#000000" />
    </svg>
  )
}
