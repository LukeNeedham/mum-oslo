import { expect, test } from 'vitest'
import { StoryProvider } from '@/domain/provider/StoryProvider'
import { layoutPage, storyLayout } from '@/presentation/common/storyLayout'

test('the icon follows the end of the Norwegian phrase, and the two are centred together', () => {
  for (const page of StoryProvider.pages) {
    const { norwegian, icon } = layoutPage(page, true)
    const last = norwegian[norwegian.length - 1]
    expect(icon).not.toBeNull()
    expect(icon!.cy).toBeLessThan(last.y)
    expect(icon!.cy).toBeGreaterThan(last.y - 62)
    const left = last.x
    const right = icon!.cx + icon!.radius
    expect((left + right) / 2).toBeCloseTo(storyLayout.textX, 5)
    expect(left).toBeGreaterThan(storyLayout.band.x)
    expect(right).toBeLessThan(storyLayout.band.x + storyLayout.band.width)
  }
})

test('without an icon the Norwegian rows are centred as they are', () => {
  const { norwegian, icon } = layoutPage(StoryProvider.pages[0], false)
  expect(icon).toBeNull()
  expect(norwegian.every((row) => row.anchor === 'middle' && row.x === storyLayout.textX)).toBe(
    true,
  )
})
