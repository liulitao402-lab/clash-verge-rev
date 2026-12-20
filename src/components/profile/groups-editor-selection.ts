export type SelectAllShortcutEvent = {
  key: string
  metaKey: boolean
  ctrlKey: boolean
  altKey: boolean
  shiftKey: boolean
  isComposing?: boolean
}

/** Match the platform's primary select-all shortcut without hijacking Mac Ctrl+A. */
export const isSelectAllShortcut = (
  event: SelectAllShortcutEvent,
  isMac = OS_PLATFORM === 'darwin',
) =>
  !event.isComposing &&
  !event.altKey &&
  !event.shiftKey &&
  event.key.toLowerCase() === 'a' &&
  (isMac ? event.metaKey : event.ctrlKey)

/** Keep the current order and append every option that is not selected yet. */
export const mergeSelectedOptions = (
  selected: readonly string[],
  options: readonly string[],
) => {
  const next = [...selected]
  const seen = new Set(selected)
  for (const option of options) {
    if (seen.has(option)) continue
    seen.add(option)
    next.push(option)
  }
  return next
}
