import React from 'react'
import type { Block } from '@/types'
import { Brands } from './Brands'
import { Contact } from './Contact'
import { Facts } from './Facts'
import { Industries } from './Industries'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Range } from './Range'
import { Split } from './Split'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  brands: Brands,
  contact: Contact,
  facts: Facts,
  industries: Industries,
  placeholder: Placeholder,
  prose: Prose,
  range: Range,
  split: Split,
  works: Works,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
