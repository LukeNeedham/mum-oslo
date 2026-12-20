'use client'

import { useMemo, useState, useSyncExternalStore } from 'react'
import { QrCodeProvider } from '@/domain/provider/QrCodeProvider'
import { StoryProvider } from '@/domain/provider/StoryProvider'
import { UrlProvider } from '@/domain/provider/UrlProvider'
import type { PrintUiState } from '@/presentation/feature/print/PrintUiState'

const subscribe = () => () => {}

/** The state and the actions of the printable edition. The QR codes point at the address the page is opened on. */
export function usePrintViewModel() {
  const [withQr, setWithQr] = useState(true)
  const origin = useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => StoryProvider.baseUrl,
  )

  const pages = useMemo(
    () =>
      StoryProvider.pages.map((page) => {
        const playUrl = `${origin}${UrlProvider.play(page.number)}`
        return { page, playUrl, qr: withQr ? QrCodeProvider.modules(playUrl) : null }
      }),
    [origin, withQr],
  )

  const uiState: PrintUiState = { pages, withQr, homeUrl: UrlProvider.home }
  return { uiState, onToggleQr: () => setWithQr((value) => !value), onPrint: () => window.print() }
}
