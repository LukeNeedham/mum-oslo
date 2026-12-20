import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react'
import NextLink from 'next/link'
import { RootScaffold } from '@/presentation/common/RootScaffold'
import type { HomeUiState } from '@/presentation/feature/home/HomeUiState'

interface Props {
  uiState: HomeUiState
  onToggleEnglish: () => void
}

/** All of the UI of the cover and contents. Stateless: state comes down, events go up. */
export function HomePageContent({ uiState, onToggleEnglish }: Props) {
  return (
    <RootScaffold>
      <VStack gap="32px" align="stretch">
        <VStack gap="12px" textAlign="center">
          <Text textStyle="mainTitle">{uiState.title}</Text>
          <Text textStyle="subTitle" fontWeight="400">
            {uiState.subtitle}
          </Text>
          <Button asChild size="xl">
            <NextLink href={uiState.startUrl}>Start the story</NextLink>
          </Button>
        </VStack>
        <HStack justify="space-between" wrap="wrap">
          <Text textStyle="subTitle">Contents</Text>
          <Button variant="outline" aria-pressed={uiState.showEnglish} onClick={onToggleEnglish}>
            {uiState.showEnglish ? 'Hide English' : 'Show English'}
          </Button>
        </HStack>
        <VStack as="ol" gap="12px" align="stretch" listStyleType="none" m="0" p="0">
          {uiState.entries.map((entry) => (
            <Box as="li" key={entry.number}>
              <NextLink href={entry.url}>
                <Box borderWidth="1px" borderRadius="lg" p="16px">
                  <Text textStyle="fine">
                    {entry.number}. {entry.title}
                  </Text>
                  <Text textStyle="body" fontStyle="italic" color="#a3261c">
                    {entry.norwegian}
                  </Text>
                  {uiState.showEnglish ? <Text textStyle="body">{entry.english}</Text> : null}
                </Box>
              </NextLink>
            </Box>
          ))}
        </VStack>
        <Button asChild variant="outline" alignSelf="center">
          <NextLink href={uiState.printUrl}>Printable edition</NextLink>
        </Button>
      </VStack>
    </RootScaffold>
  )
}
