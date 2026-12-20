'use client'

import { PrintPageContent } from '@/presentation/feature/print/PrintPageContent'
import { usePrintViewModel } from '@/presentation/feature/print/usePrintViewModel'

/** Connects the printable edition to the app. No UI of its own. */
export function PrintPage() {
  const { uiState, onToggleQr, onPrint } = usePrintViewModel()
  return <PrintPageContent uiState={uiState} onToggleQr={onToggleQr} onPrint={onPrint} />
}
