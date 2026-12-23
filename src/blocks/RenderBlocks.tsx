import React from 'react'
import type { Block } from '@/types'
import { ContactBand } from './ContactBand'
import { Facts } from './Facts'
import { List } from './List'
import { Brands, Logos } from './Logos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Source } from './Source'
import { Statement } from './Statement'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  brands: Brands,
  contact: ContactBand,
  facts: Facts,
  list: List,
  logos: Logos,
  placeholder: Placeholder,
  prose: Prose,
  source: Source,
  statement: Statement,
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
