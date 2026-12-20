import { expect, test } from 'vitest'
import { QrCodeProvider } from '@/domain/provider/QrCodeProvider'
import { StoryProvider } from '@/domain/provider/StoryProvider'

test('every page has three lines, a phrase and numbered files', () => {
  expect(StoryProvider.pages).toHaveLength(8)
  StoryProvider.pages.forEach((page, index) => {
    expect(page.number).toBe(index + 1)
    expect(page.lines).toHaveLength(3)
    expect(page.artUrl).toBe(`/assets/page-${page.id}.png`)
    expect(page.audioUrl).toBe(`/audio/page-${page.id}.mp3`)
  })
})

test('the café page is the reference beat', () => {
  const page = StoryProvider.getPage(3)
  expect(page?.norwegian).toBe('«Hvor mye koster dette?»')
  expect(page?.english).toBe('(How much does this cost?)')
})

test('a QR code is a square of modules', () => {
  const modules = QrCodeProvider.modules('https://example.com/play/3')
  expect(modules.length).toBeGreaterThan(20)
  expect(modules.every((row) => row.length === modules.length)).toBe(true)
})
