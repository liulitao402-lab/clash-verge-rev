import { compileStringMatcher } from '@/utils/search-matcher'

export const filterLocalOptions = <T>(
  options: readonly T[],
  query: string,
  getSearchFields: (option: T) => readonly (string | null | undefined)[],
): readonly T[] => {
  const terms = query.trim().split(/\s+/).filter(Boolean)
  if (terms.length === 0) return options

  const matchers = terms.map((term) => compileStringMatcher(term).matcher)
  return options.filter((option) => {
    const fields = getSearchFields(option)
    return matchers.every((matcher) =>
      fields.some((field) => field != null && matcher(field)),
    )
  })
}
