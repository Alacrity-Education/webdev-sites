import React from 'react'
import type { Block, Lang } from '@/types'
import { Clients } from './Clients'
import { Columns } from './Columns'
import { Enquiry } from './Enquiry'
import { Facts } from './Facts'
import { Notice } from './Notice'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Ship } from './Ship'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  clients: Clients,
  columns: Columns,
  enquiry: Enquiry,
  facts: Facts,
  notice: Notice,
  placeholder: Placeholder,
  prose: Prose,
  ship: Ship,
  split: Split,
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
