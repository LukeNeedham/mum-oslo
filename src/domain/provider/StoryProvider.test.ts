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

test('every page ends on a different Norwegian word', () => {
  const lastWords = StoryProvider.pages.map((page) => {
    const words = page.norwegian
      .replace(/[«»?!.,]/g, '')
      .trim()
      .split(/\s+/)
    return words[words.length - 1].toLowerCase()
  })
  expect(new Set(lastWords).size).toBe(lastWords.length)
})

test('the pages follow the planned story', () => {
  expect(StoryProvider.getPage(1)?.norwegian).toBe('«Se! Utgang!»')
  expect(StoryProvider.getPage(1)?.sign?.text).toBe('Utgang')
  expect(StoryProvider.getPage(5)?.norwegian).toBe('«Snakker du engelsk? Det er for dem.»')
  expect(StoryProvider.getPage(8)?.norwegian).toBe('«God natt, sov godt!»')
})

test('a QR code is a square of modules', () => {
  const modules = QrCodeProvider.modules('https://example.com/play/3')
  expect(modules.length).toBeGreaterThan(20)
  expect(modules.every((row) => row.length === modules.length)).toBe(true)
})
