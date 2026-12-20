export interface HomeEntry {
  number: number
  title: string
  norwegian: string
  english: string
  url: string
}

export interface HomeUiState {
  title: string
  subtitle: string
  coverUrl: string
  startUrl: string
  printUrl: string
  entries: HomeEntry[]
  showEnglish: boolean
}
