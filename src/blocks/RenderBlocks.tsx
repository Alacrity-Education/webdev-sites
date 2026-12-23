import React from 'react'
import type { Page } from '@/types'
import { ContactCard } from './Contact'
import { Equipment, Services, Works } from './Home'
import { Exports, Fields, History, Olt, Refs } from './Inner'

const BLOCKS: Record<string, React.ComponentType<never>> = {
  contactCard: ContactCard,
  equipment: Equipment,
  exports: Exports,
  fields: Fields,
  history: History,
  olt: Olt,
  refs: Refs,
  services: Services,
  works: Works,
}

export const RenderBlocks: React.FC<{ page: Page }> = ({ page }) => (
  <>
    {page.layout.map(({ blockType, ...props }, i) => {
      const Block = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Block) throw new Error(`${page.lang}/${page.slug}: no block named "${blockType}"`)
      return <Block key={i} lang={page.lang} {...props} />
    })}
  </>
)
