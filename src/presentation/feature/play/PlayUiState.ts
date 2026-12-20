import type { StoryPage } from '@/domain/model/StoryPage'

export interface PlayUiState {
  page: StoryPage
  pageUrl: string
  slow: boolean
  playing: boolean
  /** The browser would not start sound on its own, so the visitor has to tap. */
  needsTap: boolean
}
