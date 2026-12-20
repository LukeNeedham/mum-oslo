'use client'

import { StoryProvider } from '@/domain/provider/StoryProvider'
import { UrlProvider } from '@/domain/provider/UrlProvider'
import type { ReaderUiState } from '@/presentation/feature/reader/ReaderUiState'
import { useStoryAudio } from '@/presentation/common/useStoryAudio'

/** The state and the actions of one page of the book. The audio only ever starts from a tap. */
export function useReaderViewModel(pageNumber: number) {
  const page = StoryProvider.getPage(pageNumber) ?? StoryProvider.pages[0]
  const audio = useStoryAudio(page.audioUrl, page.norwegian)

  const uiState: ReaderUiState = {
    page,
    previousUrl: StoryProvider.getPage(page.number - 1) ? UrlProvider.page(page.number - 1) : null,
    nextUrl: StoryProvider.getPage(page.number + 1) ? UrlProvider.page(page.number + 1) : null,
    homeUrl: UrlProvider.home,
    slow: audio.slow,
    playing: audio.playing,
  }

  return { uiState, onPlay: () => void audio.play(), onToggleSlow: audio.toggleSlow }
}
