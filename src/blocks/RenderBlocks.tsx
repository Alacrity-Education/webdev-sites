import React from 'react'
import type { Block } from '@/types'
import { Columns } from './Columns'
import { ContactBand } from './ContactBand'
import { Documents } from './Documents'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Source } from './Source'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  columns: Columns,
  contact: ContactBand,
  documents: Documents,
  facts: Facts,
  placeholder: Placeholder,
  prose: Prose,
  source: Source,
  steps: Steps,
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
