import React from 'react'
import type { Block } from '@/types'
import { Entries } from './Entries'
import { Facts } from './Facts'
import { Lists } from './Lists'
import { Mosaic } from './Mosaic'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Source } from './Source'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  entries: Entries,
  facts: Facts,
  lists: Lists,
  mosaic: Mosaic,
  offer: Offer,
  placeholder: Placeholder,
  prose: Prose,
  source: Source,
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
