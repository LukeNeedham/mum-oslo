'use client'

import { useState } from 'react'
import { StoryProvider } from '@/domain/provider/StoryProvider'
import { UrlProvider } from '@/domain/provider/UrlProvider'
import type { HomeUiState } from '@/presentation/feature/home/HomeUiState'

/** The state and the actions of the cover and contents. It knows nothing of how the page looks. */
export function useHomeViewModel() {
  const [showEnglish, setShowEnglish] = useState(true)

  const uiState: HomeUiState = {
    title: StoryProvider.title,
    subtitle: StoryProvider.subtitle,
    coverUrl: StoryProvider.pages[2].artUrl,
    startUrl: UrlProvider.page(1),
    printUrl: UrlProvider.print,
    entries: StoryProvider.pages.map((page) => ({
      number: page.number,
      title: page.title,
      norwegian: page.norwegian,
      english: page.english,
      url: UrlProvider.page(page.number),
    })),
    showEnglish,
  }
  return { uiState, onToggleEnglish: () => setShowEnglish((value) => !value) }
}
