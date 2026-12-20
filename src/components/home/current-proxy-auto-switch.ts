import {
  isIdleChain,
  isInteractableMember,
  resolveMember,
  type InteractableProxyMember,
  type ProxyGroupView,
  type ProxyViewV1,
} from '@/types/proxy-view'
import { selectLowestDelay } from '@/utils/delay'

const NON_PROXY_NAMES = new Set(['DIRECT', 'REJECT'])

export const SELECTABLE_GROUP_TYPES: readonly string[] = [
  'Selector',
  'URLTest',
  'Fallback',
]

export const getSwitchCandidates = (
  view: ProxyViewV1,
  group: Pick<ProxyGroupView, 'members'>,
): InteractableProxyMember[] =>
  group.members.flatMap((memberRef) => {
    const member = resolveMember(view, memberRef)
    return isInteractableMember(member) &&
      !isIdleChain(member) &&
      !NON_PROXY_NAMES.has(member.ref.name)
      ? [member]
      : []
  })

export const shouldUnfixAutomaticGroup = (
  group: Pick<ProxyGroupView, 'type'>,
  currentName: string,
  candidates: readonly InteractableProxyMember[],
  delayOf: (member: InteractableProxyMember) => number,
  timeout?: number,
): boolean => {
  if (group.type !== 'URLTest' && group.type !== 'Fallback') return false
  if (!currentName || NON_PROXY_NAMES.has(currentName)) return false

  const fastest = selectLowestDelay(candidates, delayOf, timeout)
  return !!fastest && fastest.ref.name !== currentName
}
