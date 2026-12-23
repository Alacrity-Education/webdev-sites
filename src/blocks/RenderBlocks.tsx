import React from 'react'
import type { Block, Lang } from '@/types'
import { Columns } from './Columns'
import { Documents } from './Documents'
import { Enquiry } from './Enquiry'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Range } from './Range'
import { Space } from './Space'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  columns: Columns,
  documents: Documents,
  enquiry: Enquiry,
  facts: Facts,
  gallery: Gallery,
  placeholder: Placeholder,
  prose: Prose,
  range: Range,
  space: Space,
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
