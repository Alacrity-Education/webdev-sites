import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Clients } from './Clients'
import { Compare } from './Compare'
import { ContactStrip, Offer } from './Contact'
import { Facts } from './Facts'
import { MaxSizes } from './MaxSizes'
import { Openings } from './Openings'
import { Pair } from './Pair'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  clients: Clients,
  compare: Compare,
  contactStrip: ContactStrip,
  facts: Facts,
  maxSizes: MaxSizes,
  offer: Offer,
  openings: Openings,
  pair: Pair,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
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
