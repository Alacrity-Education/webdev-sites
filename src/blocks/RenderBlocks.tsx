import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { Areas } from './Areas'
import { Contact } from './Contact'
import { Docs, Facts, List, Programmes, Rows, Steps, Table, Tiles } from './Lists'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  areas: Areas,
  contact: Contact,
  docs: Docs,
  facts: Facts,
  list: List,
  programmes: Programmes,
  rows: Rows,
  steps: Steps,
  table: Table,
  text: Section,
  tiles: Tiles,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} lang={lang} {...props} />
    })}
  </>
)
