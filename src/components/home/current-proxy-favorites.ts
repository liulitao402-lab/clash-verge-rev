export type FavoriteNodesByGroup = Record<string, string[]>

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

export const getFavoriteNodeNames = (
  favoritesByGroup: FavoriteNodesByGroup | null | undefined,
  groupName: string,
): string[] => {
  if (!isRecord(favoritesByGroup)) return []
  const names = favoritesByGroup[groupName]
  if (!Array.isArray(names)) return []
  return Array.from(
    new Set(
      names.filter(
        (name): name is string => typeof name === 'string' && name.length > 0,
      ),
    ),
  )
}

export const removeFavoriteNode = (
  favoritesByGroup: FavoriteNodesByGroup,
  groupName: string,
  nodeName: string,
): FavoriteNodesByGroup => {
  const current = getFavoriteNodeNames(favoritesByGroup, groupName)
  const next = current.filter((name) => name !== nodeName)
  if (next.length === 0) {
    const { [groupName]: _removed, ...rest } = favoritesByGroup
    return rest
  }
  return { ...favoritesByGroup, [groupName]: next }
}

export const toggleFavoriteNode = (
  favoritesByGroup: FavoriteNodesByGroup,
  groupName: string,
  nodeName: string,
): FavoriteNodesByGroup => {
  const current = getFavoriteNodeNames(favoritesByGroup, groupName)
  if (current.includes(nodeName)) {
    return removeFavoriteNode(favoritesByGroup, groupName, nodeName)
  }
  return { ...favoritesByGroup, [groupName]: [...current, nodeName] }
}
