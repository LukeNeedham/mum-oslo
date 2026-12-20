import { ChakraProvider } from '@chakra-ui/react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { StoryProvider } from '@/domain/provider/StoryProvider'
import { HomePageContent } from '@/presentation/feature/home/HomePageContent'
import { system } from '@/presentation/theme/system'

afterEach(cleanup)

const entries = StoryProvider.pages.map((page) => ({
  number: page.number,
  title: page.title,
  norwegian: page.norwegian,
  english: page.english,
  url: `/page/${page.number}`,
}))

function renderContent(showEnglish: boolean, onToggleEnglish = () => {}) {
  render(
    <ChakraProvider value={system}>
      <HomePageContent
        uiState={{
          title: 'Title',
          subtitle: 'Sub',
          coverUrl: '',
          startUrl: '/page/1',
          printUrl: '/print',
          entries,
          showEnglish,
        }}
        onToggleEnglish={onToggleEnglish}
      />
    </ChakraProvider>,
  )
}

test('lists the phrases with their English', () => {
  renderContent(true)
  expect(screen.getByText('«En kaffe med melk, vær så snill.»')).toBeDefined()
  expect(screen.getByText('(A coffee with milk, please.)')).toBeDefined()
})

test('hides the English when told to', () => {
  renderContent(false)
  expect(screen.queryByText('(A coffee with milk, please.)')).toBeNull()
  expect(screen.getByText('Show English')).toBeDefined()
})

test('reports the toggle as an event', () => {
  const onToggleEnglish = vi.fn()
  renderContent(true, onToggleEnglish)
  fireEvent.click(screen.getByText('Hide English'))
  expect(onToggleEnglish).toHaveBeenCalledTimes(1)
})
