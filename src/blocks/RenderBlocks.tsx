import React from 'react'
import type { Page } from '@/types'
import { ContactCard } from './Contact'
import { Drawings, Funding, Notice, Rows, Steps } from './Simple'
import { Types } from './Types'
import { Works } from './Works'

const BLOCKS: Record<string, React.ComponentType<never>> = {
  contactCard: ContactCard,
  drawings: Drawings,
  funding: Funding,
  notice: Notice,
  rows: Rows,
  steps: Steps,
  types: Types,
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
