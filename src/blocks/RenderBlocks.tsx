import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Facts } from './Facts'
import { Groups, Kinds, Offer, Services } from './Lists'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  facts: Facts,
  groups: Groups,
  kinds: Kinds,
  offer: Offer,
  services: Services,
  photos: Photos,
  placeholder: Placeholder,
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
