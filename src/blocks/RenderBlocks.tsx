import React from 'react'
import type { Page } from '@/types'
import { ContactCard } from './Contact'
import { Opening } from './Opening'
import { AllProjects, Projects } from './Projects'
import { Feature, Fields, Names, Partners, Pictures, Rows } from './Simple'

const BLOCKS: Record<string, React.ComponentType<never>> = {
  allProjects: AllProjects,
  contactCard: ContactCard,
  feature: Feature,
  fields: Fields,
  names: Names,
  opening: Opening,
  partners: Partners,
  pictures: Pictures,
  projects: Projects,
  rows: Rows,
}

/** `blockType` in content/pages/*.json is the component; the other fields are its props. */
export const RenderBlocks: React.FC<{ page: Page }> = ({ page }) => (
  <>
    {page.layout.map(({ blockType, ...props }, i) => {
      const Block = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Block) throw new Error(`${page.lang}/${page.slug}: no block named "${blockType}"`)
      return <Block key={i} lang={page.lang} {...props} />
    })}
  </>
)
