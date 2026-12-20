import { Button, Text, VStack } from '@chakra-ui/react'
import NextLink from 'next/link'
import { RootScaffold } from '@/presentation/common/RootScaffold'
import type { PlayUiState } from '@/presentation/feature/play/PlayUiState'

interface Props {
  uiState: PlayUiState
  onPlay: () => void
  onToggleSlow: () => void
}

/** All of the UI of the audio landing page. Stateless: state comes down, events go up. */
export function PlayPageContent({ uiState, onPlay, onToggleSlow }: Props) {
  const { page, pageUrl, slow, playing, needsTap } = uiState
  return (
    <RootScaffold>
      <VStack gap="24px" textAlign="center">
        <Text textStyle="body">Page {page.number}</Text>
        <Text textStyle="mainTitle" color="#a3261c" fontStyle="italic">
          {page.norwegian}
        </Text>
        <Text textStyle="subTitle">{page.english}</Text>
        <Text textStyle="body">Say it like: {page.pronunciation}</Text>
        <Button
          size="2xl"
          w="full"
          maxW="420px"
          h="120px"
          onClick={onPlay}
          colorPalette={needsTap ? 'red' : 'gray'}
        >
          {playing ? 'Playing…' : needsTap ? 'Tap to listen' : 'Listen again'}
        </Button>
        <Button variant={slow ? 'solid' : 'outline'} aria-pressed={slow} onClick={onToggleSlow}>
          Slow 0.75×
        </Button>
        <Button asChild variant="plain">
          <NextLink href={pageUrl}>Back to the page</NextLink>
        </Button>
      </VStack>
    </RootScaffold>
  )
}
