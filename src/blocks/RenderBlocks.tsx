import React from 'react'
import type { Block } from '@/types'
import { Entries } from './Entries'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Services } from './Services'
import { Source } from './Source'
import { Stages } from './Stages'
import { Tiles } from './Tiles'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  entries: Entries,
  facts: Facts,
  gallery: Gallery,
  offer: Offer,
  placeholder: Placeholder,
  prose: Prose,
  services: Services,
  source: Source,
  stages: Stages,
  tiles: Tiles,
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
