import type { StoryPage } from '@/domain/model/StoryPage'

export interface PrintPageUiState {
  page: StoryPage
  playUrl: string
  /** The dark modules of the QR code, or `null` in the mode without icons. */
  qr: boolean[][] | null
}

export interface PrintUiState {
  pages: PrintPageUiState[]
  withQr: boolean
  homeUrl: string
}
