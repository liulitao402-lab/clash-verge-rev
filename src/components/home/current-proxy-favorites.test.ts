import { expect, test } from 'vitest'

import {
  getFavoriteNodeNames,
  removeFavoriteNode,
  toggleFavoriteNode,
} from './current-proxy-favorites'

test('toggles favorite nodes per proxy group', () => {
  let favorites = toggleFavoriteNode({}, 'HK', 'HK 01')
  favorites = toggleFavoriteNode(favorites, 'HK', 'HK 02')
  favorites = toggleFavoriteNode(favorites, 'JP', 'JP 01')

  expect(getFavoriteNodeNames(favorites, 'HK')).toEqual(['HK 01', 'HK 02'])
  expect(getFavoriteNodeNames(favorites, 'JP')).toEqual(['JP 01'])
  expect(getFavoriteNodeNames(favorites, 'US')).toEqual([])

  favorites = toggleFavoriteNode(favorites, 'HK', 'HK 01')
  favorites = toggleFavoriteNode(favorites, 'HK', 'HK 02')

  expect(getFavoriteNodeNames(favorites, 'HK')).toEqual([])
  expect(favorites).toEqual({ JP: ['JP 01'] })

  favorites = removeFavoriteNode(favorites, 'JP', 'JP 01')
  expect(favorites).toEqual({})
})

test('ignores malformed local favorites', () => {
  expect(
    getFavoriteNodeNames({ HK: ['HK 01', 1, 'HK 01', ''] } as never, 'HK'),
  ).toEqual(['HK 01'])
  expect(getFavoriteNodeNames({ HK: 'HK 01' } as never, 'HK')).toEqual([])
})
