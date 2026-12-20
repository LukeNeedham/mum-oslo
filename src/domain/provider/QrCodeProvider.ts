import qrcode from 'qrcode-generator'

/** Draws QR codes at build time or in the browser: static, no network, nothing tracked. */
export const QrCodeProvider = {
  /** The modules of the code for `text`, `true` where a module is dark. The quiet zone is the drawer's job. */
  modules(text: string): boolean[][] {
    const qr = qrcode(0, 'M')
    qr.addData(text)
    qr.make()
    const count = qr.getModuleCount()
    return Array.from({ length: count }, (_, row) =>
      Array.from({ length: count }, (_, col) => qr.isDark(row, col)),
    )
  },
}
