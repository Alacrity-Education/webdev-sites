import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Compare } from './Compare'
import { ContactBlock } from './ContactBlock'
import { Doors, Palette } from './Doors'
import { Facts } from './Facts'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Split } from './Split'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  compare: Compare,
  contact: ContactBlock,
  doors: Doors,
  facts: Facts,
  order: Order,
  palette: Palette,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  split: Split,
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
