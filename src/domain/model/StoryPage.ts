/** One page of the storybook: three lines of narration, then the Norwegian phrase Mum uses. */
export interface StoryPage {
  number: number
  /** Two digits, as in the file names `page-03.png` and `page-03.mp3`. */
  id: string
  title: string
  /** What the picture shows: its alt text, and the brief for the illustration. */
  scene: string
  lines: [string, string, string]
  norwegian: string
  english: string
  /** A rough guide to saying the phrase, for the page that plays the audio. */
  pronunciation: string
  /** A word the picture leaves blank on purpose (a sign): it is drawn over the art as text, so it is always spelled right. */
  sign?: { text: string; x: number; y: number; size: number }
  artUrl: string
  audioUrl: string
}
