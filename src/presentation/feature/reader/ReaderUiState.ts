import type { StoryPage } from '@/domain/model/StoryPage'

export interface ReaderUiState {
  page: StoryPage
  previousUrl: string | null
  nextUrl: string | null
  homeUrl: string
  slow: boolean
  playing: boolean
}
