import { expect, test } from 'vitest'

import { filterLocalOptions } from './current-proxy-search'

const options = [
  { name: 'Auto Select', detail: 'HK 01' },
  { name: 'Proxy', detail: 'JP 02' },
]

const filter = (query: string) =>
  filterLocalOptions(options, query, ({ name, detail }) => [name, detail]).map(
    ({ name }) => name,
  )

test('filters local options by name, secondary text and keyword', () => {
  expect(filter('  hk  ')).toEqual(['Auto Select'])
  expect(filter('PROXY')).toEqual(['Proxy'])
  expect(filter('hk select')).toEqual(['Auto Select'])
  expect(filter('hk missing')).toEqual([])
  expect(filter('   ')).toEqual(['Auto Select', 'Proxy'])
})
