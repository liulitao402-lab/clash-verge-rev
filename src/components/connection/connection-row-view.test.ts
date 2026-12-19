import { expect, test } from 'vitest'

import { compileStringMatcher } from '@/utils/search-matcher'

import { getConnectionSearchFields } from './connection-row-view'
import {
  buildConnectionSearchMatchers,
  connectionMatchesSearch,
} from './connection-search'

const connection = {
  id: 'connection',
  metadata: {
    network: 'tcp',
    type: 'HTTP',
    host: 'example.com',
    sourceIP: '127.0.0.1',
    sourcePort: '50000',
    destinationPort: '443',
    destinationIP: '203.0.113.5',
    process: 'curl',
  },
  upload: 0,
  download: 0,
  start: '2026-12-19T15:00:00Z',
  chains: ['节点选择', '自动选择', 'HK 01'],
  rule: 'DomainSuffix',
  rulePayload: 'example.com',
} as IConnectionsItem

test('searches the displayed chain and rule text', () => {
  const fields = getConnectionSearchFields(connection)
  const matches = (query: string) =>
    fields.some(compileStringMatcher(query).matcher)

  expect(fields).toContain('HK 01 / 自动选择 / 节点选择')
  expect(fields).toContain('DomainSuffix(example.com)')
  expect(matches('节点选择')).toBe(true)
  expect(matches('Suffix(exam')).toBe(true)
})

test('matches fuzzy keywords across fields', () => {
  const search = (text: string) => {
    const state = {
      text,
      matchCase: false,
      matchWholeWord: false,
      useRegularExpression: false,
    }
    const matchers = buildConnectionSearchMatchers(
      state,
      compileStringMatcher(text, state).matcher,
    )
    return connectionMatchesSearch(connection, matchers)
  }

  expect(search('节点选择 DomainSuffix')).toBe(true)
  expect(search('hk 01')).toBe(true)
  expect(search('节点选择 missing')).toBe(false)
})
