'use client'

import { ReaderPageContent } from '@/presentation/feature/reader/ReaderPageContent'
import { useReaderViewModel } from '@/presentation/feature/reader/useReaderViewModel'

/** Connects one page of the book to the app. No UI of its own. */
export function ReaderPage({ pageNumber }: { pageNumber: number }) {
  const { uiState, onPlay, onToggleSlow } = useReaderViewModel(pageNumber)
  return <ReaderPageContent uiState={uiState} onPlay={onPlay} onToggleSlow={onToggleSlow} />
}
