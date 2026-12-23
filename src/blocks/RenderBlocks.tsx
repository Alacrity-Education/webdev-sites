import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Catalog } from './Catalog'
import { Facts } from './Facts'
import { Figures } from './Figures'
import { Lists } from './Lists'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Plants } from './Plants'
import { Prose } from './Prose'
import { Source } from './Source'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  catalog: Catalog,
  facts: Facts,
  figures: Figures,
  lists: Lists,
  offer: Offer,
  placeholder: Placeholder,
  plants: Plants,
  prose: Prose,
  source: Source,
  split: Split,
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
