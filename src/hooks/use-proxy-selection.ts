import { useCallback } from 'react'

import { switchProxyNode } from '@/services/cmds'
import { mutate } from '@/services/mutate'

interface ProxySelectionOptions {
  onError?: (error: any) => void
}

interface ProxyChangeRequest {
  groupName: string
  proxyName: string
  unfix?: boolean
}

export const useProxySelection = (options: ProxySelectionOptions = {}) => {
  const { onError } = options

  const executeChange = useCallback(
    async ({ groupName, proxyName, unfix }: ProxyChangeRequest) => {
      try {
        await mutate(
          () => switchProxyNode(groupName, proxyName, unfix === true),
          { id: `select-proxy-node:${groupName}`, errorNotice: false },
        )
      } catch (error) {
        console.error(
          `[ProxySelection] Failed to switch proxy: ${groupName} -> ${proxyName}`,
          error,
        )
        onError?.(error)
      }
    },
    [onError],
  )

  const select = useCallback(
    (groupName: string, proxyName: string, fixed?: string) => {
      void executeChange({
        groupName,
        proxyName,
        unfix: fixed === proxyName,
      })
    },
    [executeChange],
  )

  const unfix = useCallback(
    (groupName: string) => {
      void executeChange({ groupName, proxyName: '', unfix: true })
    },
    [executeChange],
  )

  return { select, unfix }
}
