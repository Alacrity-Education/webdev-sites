import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Clients } from './Clients'
import { Contact } from './Contact'
import { Facts } from './Facts'
import { Lines } from './Lines'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Sorts } from './Sorts'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  clients: Clients,
  contact: Contact,
  facts: Facts,
  lines: Lines,
  offer: Offer,
  placeholder: Placeholder,
  prose: Prose,
  sorts: Sorts,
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
