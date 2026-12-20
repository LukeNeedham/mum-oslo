import { act, renderHook } from '@testing-library/react'
import { expect, test } from 'vitest'
import { useHomeViewModel } from '@/presentation/feature/home/useHomeViewModel'

test('toggles the English', () => {
  const { result } = renderHook(() => useHomeViewModel())
  expect(result.current.uiState.showEnglish).toBe(true)
  expect(result.current.uiState.entries).toHaveLength(8)

  act(() => result.current.onToggleEnglish())

  expect(result.current.uiState.showEnglish).toBe(false)
})
