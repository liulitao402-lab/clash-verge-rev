import { describe, expect, test } from 'vitest'

import {
  classifyDelay,
  compareByDelay,
  DEFAULT_DELAY_TIMEOUT,
  selectLowestDelay,
} from './delay'

describe('delay semantics', () => {
  test('classifies measurements and core sentinel values', () => {
    expect([
      classifyDelay(120),
      classifyDelay(-2),
      classifyDelay(-1),
      classifyDelay(0),
      classifyDelay(DEFAULT_DELAY_TIMEOUT),
      classifyDelay(1e5 + 1),
      classifyDelay(Number.NaN),
    ]).toEqual([
      'measured',
      'testing',
      'untested',
      'timeout',
      'timeout',
      'error',
      'untested',
    ])
    expect(classifyDelay(3000, 5000)).toBe('measured')
    expect(classifyDelay(3000, 2000)).toBe('timeout')
  })

  test('sorts measurements first and sentinel states by meaning', () => {
    const delays = [-1, 0, -2, 1e5 + 1, 300, 100]

    expect(delays.sort(compareByDelay)).toEqual([100, 300, 0, 1e5 + 1, -2, -1])
  })

  test('keeps the comparator symmetric', () => {
    const direction = (value: number) => Math.sign(value)
    const samples = [150, 0, -1, -2, 1e5 + 1]

    for (const a of samples) {
      for (const b of samples) {
        expect(
          direction(compareByDelay(a, b)) + direction(compareByDelay(b, a)),
        ).toBe(0)
      }
    }
  })

  test('selects the lowest measured delay and ignores unusable values', () => {
    const items = [-1, -2, 0, 1e5 + 1, 300, 120, 120, 8000]

    expect(selectLowestDelay(items, (delay) => delay)).toBe(120)
    expect(selectLowestDelay([3000, 0], (delay) => delay, 2000)).toBeUndefined()
    expect(selectLowestDelay([80, 3000], (delay) => delay, 2000)).toBe(80)
    expect(selectLowestDelay([3000], (delay) => delay, 0)).toBe(3000)
  })
})
