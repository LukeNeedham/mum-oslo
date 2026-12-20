'use client'

import { PlayPageContent } from '@/presentation/feature/play/PlayPageContent'
import { usePlayViewModel } from '@/presentation/feature/play/usePlayViewModel'

/** Connects the audio landing page to the app. No UI of its own. */
export function PlayPage({ pageNumber }: { pageNumber: number }) {
  const { uiState, onPlay, onToggleSlow } = usePlayViewModel(pageNumber)
  return <PlayPageContent uiState={uiState} onPlay={onPlay} onToggleSlow={onToggleSlow} />
}
