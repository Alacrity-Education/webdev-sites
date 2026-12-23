import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Facts } from './Facts'
import { Index } from './Index'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Prices } from './Prices'
import { Project } from './Project'
import { Prose } from './Prose'
import { Rentals } from './Rentals'
import { Split } from './Split'
import { Terms } from './Terms'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  facts: Facts,
  index: Index,
  offer: Offer,
  placeholder: Placeholder,
  prices: Prices,
  project: Project,
  prose: Prose,
  rentals: Rentals,
  split: Split,
  terms: Terms,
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
