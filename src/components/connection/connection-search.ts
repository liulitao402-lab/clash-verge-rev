import type { SearchState } from '@/components/base'
import { compileStringMatcher } from '@/utils/search-matcher'

import { getConnectionSearchFields } from './connection-row-view'

export const buildConnectionSearchMatchers = (
  searchState: SearchState,
  match: (content: string) => boolean,
) => {
  const text = searchState.text.trim()
  if (!text) return []
  if (searchState.useRegularExpression || searchState.matchWholeWord) {
    return [match]
  }
  const terms = text.split(/\s+/)
  if (terms.length === 1) return [match]
  return terms.map((term) => compileStringMatcher(term, searchState).matcher)
}

export const connectionMatchesSearch = (
  connection: IConnectionsItem,
  matchers: readonly ((content: string) => boolean)[],
) => {
  if (matchers.length === 0) return true
  const fields = getConnectionSearchFields(connection)
  return matchers.every((matcher) => fields.some((field) => matcher(field)))
}
