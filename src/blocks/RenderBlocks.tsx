import React from 'react'
import type { Block, Lang } from '@/types'
import { Docs } from './Docs'
import { Facts } from './Facts'
import { Groups } from './Groups'
import { Limits } from './Limits'
import { Offer } from './Offer'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Scale } from './Scale'
import { Specs } from './Specs'
import { Split } from './Split'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  docs: Docs,
  facts: Facts,
  groups: Groups,
  limits: Limits,
  offer: Offer,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  scale: Scale,
  specs: Specs,
  split: Split,
  table: Table,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
