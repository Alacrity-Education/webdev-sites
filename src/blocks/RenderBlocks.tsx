import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Features } from './Features'
import { Firm } from './Firm'
import { Maker } from './Maker'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Places } from './Places'
import { Range } from './Range'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  features: Features,
  firm: Firm,
  maker: Maker,
  offer: Offer,
  placeholder: Placeholder,
  places: Places,
  range: Range,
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
