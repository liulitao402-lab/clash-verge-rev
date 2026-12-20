import { describe, expect, test } from 'vitest'

import {
  isSelectAllShortcut,
  mergeSelectedOptions,
  type SelectAllShortcutEvent,
} from './groups-editor-selection'

const shortcut: SelectAllShortcutEvent = {
  key: 'a',
  metaKey: false,
  ctrlKey: false,
  altKey: false,
  shiftKey: false,
  isComposing: false,
}

describe('groups editor selection shortcuts', () => {
  test('matches the platform primary modifier only without extra modifiers', () => {
    expect(isSelectAllShortcut({ ...shortcut, metaKey: true }, true)).toBe(true)
    expect(isSelectAllShortcut({ ...shortcut, ctrlKey: true }, true)).toBe(
      false,
    )
    expect(isSelectAllShortcut({ ...shortcut, ctrlKey: true }, false)).toBe(
      true,
    )
    expect(isSelectAllShortcut({ ...shortcut, metaKey: true }, false)).toBe(
      false,
    )
    expect(
      isSelectAllShortcut({ ...shortcut, key: 'A', metaKey: true }, true),
    ).toBe(true)
    expect(
      isSelectAllShortcut({ ...shortcut, metaKey: true, shiftKey: true }, true),
    ).toBe(false)
    expect(
      isSelectAllShortcut({ ...shortcut, metaKey: true, altKey: true }, true),
    ).toBe(false)
    expect(
      isSelectAllShortcut(
        { ...shortcut, metaKey: true, isComposing: true },
        true,
      ),
    ).toBe(false)
    expect(
      isSelectAllShortcut({ ...shortcut, key: 'b', metaKey: true }, true),
    ).toBe(false)
  })

  test('keeps selected order and appends each remaining option once', () => {
    expect(
      mergeSelectedOptions(
        ['Node B', 'DIRECT'],
        ['Node A', 'Node B', 'DIRECT', 'Node A', 'Group A'],
      ),
    ).toEqual(['Node B', 'DIRECT', 'Node A', 'Group A'])
    expect(mergeSelectedOptions([], ['Node A', 'Node B'])).toEqual([
      'Node A',
      'Node B',
    ])
    expect(mergeSelectedOptions(['Node A'], [])).toEqual(['Node A'])
  })
})
