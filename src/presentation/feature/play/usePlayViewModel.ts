'use client'

import { useEffect, useState } from 'react'
import { StoryProvider } from '@/domain/provider/StoryProvider'
import { UrlProvider } from '@/domain/provider/UrlProvider'
import type { PlayUiState } from '@/presentation/feature/play/PlayUiState'
import { useStoryAudio } from '@/presentation/common/useStoryAudio'

/** The landing page of a printed QR code: it tries to play at once, and shows a big button when the browser says no. */
export function usePlayViewModel(pageNumber: number) {
  const page = StoryProvider.getPage(pageNumber) ?? StoryProvider.pages[0]
  const audio = useStoryAudio(page.audioUrl, page.norwegian)
  const [needsTap, setNeedsTap] = useState(false)
  const { play } = audio

  useEffect(() => {
    let cancelled = false
    void play().then((started) => {
      if (!cancelled && !started) setNeedsTap(true)
    })
    return () => {
      cancelled = true
    }
    // Only once, when the page opens: later plays come from the button
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const uiState: PlayUiState = {
    page,
    pageUrl: UrlProvider.page(page.number),
    slow: audio.slow,
    playing: audio.playing,
    needsTap,
  }
  return { uiState, onPlay: () => void audio.play(), onToggleSlow: audio.toggleSlow }
}
