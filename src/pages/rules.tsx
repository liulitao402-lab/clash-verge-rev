import { AddRounded } from '@mui/icons-material'
import { Box, Button } from '@mui/material'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import {
  BaseEmpty,
  BasePage,
  BaseSearchBox,
  VirtualList,
  type VirtualListHandle,
} from '@/components/base'
import { ScrollTopButton } from '@/components/layout/scroll-top-button'
import { RulesEditorViewer } from '@/components/profile/rules-editor-viewer'
import { ProviderButton } from '@/components/rule/provider-button'
import RuleItem from '@/components/rule/rule-item'
import { usePageSearch } from '@/hooks/use-page-search'
import { useProfiles } from '@/hooks/use-profiles'
import { useVisibility } from '@/hooks/use-visibility'
import { useAppRefreshers, useRulesData } from '@/providers/app-data-context'
import { enhanceProfiles } from '@/services/cmds'
import { mutate } from '@/services/mutate'
import { showNotice } from '@/services/notice-service'

interface RulesEditorTarget {
  profileUid: string
  property: string
  groupsUid: string
  mergeUid: string
}

const RulesPage = () => {
  const { t } = useTranslation()
  const { rules = [] } = useRulesData()
  const { current } = useProfiles()
  const { refreshRules, refreshRuleProviders } = useAppRefreshers()
  const { searchState, match, onSearch } = usePageSearch('rules')
  const virtuosoRef = useRef<VirtualListHandle>(null)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [rulesEditor, setRulesEditor] = useState<RulesEditorTarget | null>(null)
  const pageVisible = useVisibility()

  const profileUid = current?.uid ?? ''
  const rulesProperty = current?.option?.rules ?? ''
  const groupsUid = current?.option?.groups ?? ''
  const mergeUid = current?.option?.merge ?? ''
  const canEditRules = Boolean(profileUid && rulesProperty)

  const openRulesEditor = useCallback(() => {
    if (!profileUid || !rulesProperty) return
    setRulesEditor({ profileUid, property: rulesProperty, groupsUid, mergeUid })
  }, [groupsUid, mergeUid, profileUid, rulesProperty])

  const handleRulesEditorSave = useCallback(
    async (prev?: string, curr?: string) => {
      if (prev === curr) return
      try {
        const result = await mutate(() => enhanceProfiles(), {
          id: 'enhance-profiles',
          errorNotice: false,
        })
        if (!(result.ok && result.value === true)) return
      } catch (error) {
        showNotice.error(error)
      }
    },
    [],
  )

  // 页面可见时刷新规则数据：挂载时可见或从隐藏恢复可见各触发一次
  useEffect(() => {
    if (pageVisible) {
      Promise.all([refreshRules(), refreshRuleProviders()]).catch(console.error)
    }
  }, [refreshRules, refreshRuleProviders, pageVisible])

  const filteredRules = useMemo(() => {
    const indices: number[] = []
    for (let i = 0; i < rules.length; i++) {
      if (match(rules[i].payload ?? '')) indices.push(i)
    }
    return indices
  }, [rules, match])

  const handleScroll = useCallback((e: Event) => {
    setShowScrollTop((e.target as HTMLElement).scrollTop > 100)
  }, [])

  const scrollToTop = () => {
    virtuosoRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <BasePage
      full
      title={t('rules.page.title')}
      contentStyle={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'auto',
      }}
      header={
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {canEditRules && (
            <Button
              variant="outlined"
              size="small"
              startIcon={<AddRounded />}
              onClick={openRulesEditor}
            >
              {t('rules.page.actions.addRule')}
            </Button>
          )}
          <ProviderButton />
        </Box>
      }
    >
      <Box
        sx={{
          pt: 1,
          mb: 0.5,
          mx: '10px',
          height: '36px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <BaseSearchBox
          defaultValue={searchState.text}
          {...searchState}
          onSearch={onSearch}
        />
      </Box>

      {filteredRules && filteredRules.length > 0 ? (
        <>
          <VirtualList
            ref={virtuosoRef}
            count={filteredRules.length}
            estimateSize={40}
            renderItem={(i) => (
              <RuleItem
                value={rules[filteredRules[i]]}
                lineNo={filteredRules[i] + 1}
              />
            )}
            style={{ flex: 1 }}
            onScroll={handleScroll}
          />
          <ScrollTopButton onClick={scrollToTop} show={showScrollTop} />
        </>
      ) : (
        <BaseEmpty />
      )}

      {rulesEditor && (
        <RulesEditorViewer
          groupsUid={rulesEditor.groupsUid}
          mergeUid={rulesEditor.mergeUid}
          profileUid={rulesEditor.profileUid}
          property={rulesEditor.property}
          open={true}
          onSave={handleRulesEditorSave}
          onClose={() => setRulesEditor(null)}
        />
      )}
    </BasePage>
  )
}

export default RulesPage
