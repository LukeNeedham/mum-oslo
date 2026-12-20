import { notFound } from 'next/navigation'
import { StoryProvider } from '@/domain/provider/StoryProvider'
import { PlayPage } from '@/presentation/feature/play/PlayPage'

export const dynamicParams = false

export function generateStaticParams() {
  return StoryProvider.pages.map((page) => ({ number: String(page.number) }))
}

// A route file only renders the page of its feature: the page is in presentation/feature
export default async function Page({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params
  if (!StoryProvider.getPage(Number(number))) notFound()
  return <PlayPage pageNumber={Number(number)} />
}
