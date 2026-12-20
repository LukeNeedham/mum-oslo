import { Box, Button, Flex, HStack } from '@chakra-ui/react'
import NextLink from 'next/link'
import { StorySvg } from '@/presentation/common/StorySvg'
import { overlayStyle, storyLayout } from '@/presentation/common/storyLayout'
import type { ReaderUiState } from '@/presentation/feature/reader/ReaderUiState'

interface Props {
  uiState: ReaderUiState
  onPlay: () => void
  onToggleSlow: () => void
}

const { cx, cy, radius } = storyLayout.corner

/** All of the UI of one page of the book. Stateless: state comes down, events go up. */
export function ReaderPageContent({ uiState, onPlay, onToggleSlow }: Props) {
  const { page, previousUrl, nextUrl, homeUrl, slow, playing } = uiState
  return (
    <Flex direction="column" align="center" bg="#fbf3e4" minH="100vh" gap="12px" pb="24px">
      <Box position="relative" w="full" maxW="min(100%, 75vh)">
        <StorySvg page={page} mode="web" />
        {/* A real button over the icon: it takes taps and the keyboard reliably, and sits at the same percentages as the SVG */}
        <Box
          as="button"
          position="absolute"
          borderRadius="full"
          cursor="pointer"
          aria-label={playing ? 'Playing the phrase' : 'Listen to the phrase'}
          onClick={onPlay}
          style={overlayStyle({ x: cx - radius, y: cy - radius, size: radius * 2 })}
          _focusVisible={{ outline: '4px solid #1d4ed8', outlineOffset: '3px' }}
        />
      </Box>
      <HStack gap="12px" wrap="wrap" justify="center">
        <Button asChild variant="outline" disabled={!previousUrl}>
          {previousUrl ? <NextLink href={previousUrl}>← Back</NextLink> : <span>← Back</span>}
        </Button>
        <Button variant={slow ? 'solid' : 'outline'} aria-pressed={slow} onClick={onToggleSlow}>
          Slow 0.75×
        </Button>
        <Button asChild variant="outline">
          <NextLink href={homeUrl}>Contents</NextLink>
        </Button>
        <Button asChild variant="outline" disabled={!nextUrl}>
          {nextUrl ? <NextLink href={nextUrl}>Next →</NextLink> : <span>Next →</span>}
        </Button>
      </HStack>
    </Flex>
  )
}
