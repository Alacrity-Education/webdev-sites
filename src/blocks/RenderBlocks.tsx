import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Facts } from './Facts'
import { Marks } from './Marks'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Places } from './Places'
import { Products } from './Products'
import { Profiles } from './Profiles'
import { Prose } from './Prose'
import { Source } from './Source'
import { Warranty } from './Warranty'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  facts: Facts,
  marks: Marks,
  order: Order,
  placeholder: Placeholder,
  places: Places,
  products: Products,
  profiles: Profiles,
  prose: Prose,
  source: Source,
  warranty: Warranty,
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
