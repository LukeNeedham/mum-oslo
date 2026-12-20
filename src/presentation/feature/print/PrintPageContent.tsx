import { Box, Button, HStack, Text } from '@chakra-ui/react'
import NextLink from 'next/link'
import { StorySvg } from '@/presentation/common/StorySvg'
import type { PrintUiState } from '@/presentation/feature/print/PrintUiState'

interface Props {
  uiState: PrintUiState
  onToggleQr: () => void
  onPrint: () => void
}

// One book page per sheet, 8 x 10 in (the 4:5 of the art), no browser margins; the toolbar stays off the paper
const printCss = `
@page { size: 8in 10in; margin: 0 }
@media print {
  .print-toolbar { display: none !important }
  .print-sheet { width: 8in !important; height: 10in !important; margin: 0 !important; break-after: page; page-break-after: always }
  body { background: #fff !important }
}
`

/** All of the UI of the printable edition. Stateless: state comes down, events go up. */
export function PrintPageContent({ uiState, onToggleQr, onPrint }: Props) {
  return (
    <Box bg="#e9e2d4" minH="100vh">
      <style>{printCss}</style>
      <HStack className="print-toolbar" p="16px" gap="12px" wrap="wrap" justify="center">
        <Button onClick={onPrint}>Print or save as PDF</Button>
        <Button
          variant={uiState.withQr ? 'solid' : 'outline'}
          aria-pressed={uiState.withQr}
          onClick={onToggleQr}
        >
          QR codes: {uiState.withQr ? 'on' : 'off'}
        </Button>
        <Button asChild variant="plain">
          <NextLink href={uiState.homeUrl}>Contents</NextLink>
        </Button>
        <Text textStyle="fine" w="full" textAlign="center">
          Open this page on the live site before printing: the QR codes point at the address it is
          opened on.
        </Text>
      </HStack>
      {uiState.pages.map(({ page, qr }) => (
        <Box
          key={page.id}
          className="print-sheet"
          w="min(100%, 8in)"
          mx="auto"
          mb="16px"
          bg="#fff"
          aria-label={`Page ${page.number}`}
        >
          <StorySvg page={page} mode="print" qr={qr} />
        </Box>
      ))}
    </Box>
  )
}
