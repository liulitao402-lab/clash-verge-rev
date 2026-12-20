import { describe, expect, test } from 'vitest'

import type { InteractableProxyMember } from '@/types/proxy-view'

import { shouldUnfixAutomaticGroup } from './current-proxy-auto-switch'

const member = (name: string) =>
  ({
    kind: 'node',
    ref: { kind: 'node', name, recordId: name },
  }) as InteractableProxyMember

const group = (type: string) => ({ type })

describe('current proxy automatic switching', () => {
  test('keeps selector groups manual even when a faster member is measured', () => {
    const slow = member('slow')
    const fast = member('fast')
    const delays = new Map([
      [slow, 600],
      [fast, 80],
    ])

    expect(
      shouldUnfixAutomaticGroup(
        group('Selector'),
        'slow',
        [slow, fast],
        (item) => delays.get(item)!,
      ),
    ).toBe(false)
  })

  test('ignores unmeasured, timeout, error and testing values', () => {
    const current = member('current')
    const untested = member('untested')
    const timeout = member('timeout')
    const error = member('error')
    const testing = member('testing')
    const delays = new Map([
      [current, 500],
      [untested, -1],
      [timeout, 0],
      [error, 1e5 + 1],
      [testing, -2],
    ])

    expect(
      shouldUnfixAutomaticGroup(
        group('URLTest'),
        'current',
        [current, untested, timeout, error, testing],
        (item) => delays.get(item)!,
      ),
    ).toBe(false)
  })

  test('leaves automatic groups alone when the current node is already fastest or non-proxy', () => {
    const current = member('current')
    const slower = member('slower')
    const delays = new Map([
      [current, 80],
      [slower, 300],
    ])
    const delayOf = (item: InteractableProxyMember) => delays.get(item)!

    expect(
      shouldUnfixAutomaticGroup(
        group('URLTest'),
        'current',
        [current, slower],
        delayOf,
      ),
    ).toBe(false)
    expect(
      shouldUnfixAutomaticGroup(
        group('URLTest'),
        'DIRECT',
        [current, slower],
        delayOf,
      ),
    ).toBe(false)
  })

  test('unfixes URLTest and Fallback groups when a faster node was measured', () => {
    const current = member('current')
    const fast = member('fast')
    const delays = new Map([
      [current, 600],
      [fast, 80],
    ])
    const delayOf = (item: InteractableProxyMember) => delays.get(item)!

    expect(
      shouldUnfixAutomaticGroup(
        group('URLTest'),
        'current',
        [current, fast],
        delayOf,
      ),
    ).toBe(true)
    expect(
      shouldUnfixAutomaticGroup(
        group('Fallback'),
        'current',
        [current, fast],
        delayOf,
      ),
    ).toBe(true)
    expect(
      shouldUnfixAutomaticGroup(
        group('LoadBalance'),
        'current',
        [current, fast],
        delayOf,
      ),
    ).toBe(false)
  })
})
