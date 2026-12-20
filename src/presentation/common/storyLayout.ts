/** The coordinates of a storybook page. The SVG and the button laid over its speaker icon both read these, so they line up. */
export const storyLayout = {
  width: 1200,
  height: 1500,
  band: { x: 40, y: 40, width: 1120, radius: 36 },
  textX: 600,
  /** The loudspeaker icon (web) or the QR code (print) takes this corner. */
  corner: { cx: 1070, cy: 1380, radius: 66 },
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
