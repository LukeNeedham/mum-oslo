import { ChakraProvider } from '@chakra-ui/react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { StoryProvider } from '@/domain/provider/StoryProvider'
import { ReaderPageContent } from '@/presentation/feature/reader/ReaderPageContent'
import { system } from '@/presentation/theme/system'

afterEach(cleanup)

function renderContent(onPlay = () => {}) {
  render(
    <ChakraProvider value={system}>
      <ReaderPageContent
        uiState={{
          page: StoryProvider.pages[2],
          previousUrl: '/page/2',
          nextUrl: '/page/4',
          homeUrl: '/',
          slow: false,
          playing: false,
        }}
        onPlay={onPlay}
        onToggleSlow={() => {}}
      />
    </ChakraProvider>,
  )
}

test('shows the narration and the phrase inside the picture', () => {
  renderContent()
  expect(screen.getByText('«Hvor mye koster dette?»')).toBeDefined()
  expect(screen.getByText('(How much does this cost?)')).toBeDefined()
  expect(screen.getByText(/Dad inspects a cinnamon bun/)).toBeDefined()
})

test('plays only when the speaker button is tapped', () => {
  const onPlay = vi.fn()
  renderContent(onPlay)
  expect(onPlay).not.toHaveBeenCalled()

  fireEvent.click(screen.getByRole('button', { name: 'Listen to the phrase' }))

  expect(onPlay).toHaveBeenCalledTimes(1)
})
