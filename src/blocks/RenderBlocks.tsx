import React from 'react'
import type { Block } from '@/types'
import { Bullets } from './Bullets'
import { Cards } from './Cards'
import { Detail } from './Detail'
import { Facts } from './Facts'
import { Figure } from './Figure'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Related } from './Related'
import { Rows } from './Rows'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  bullets: Bullets,
  cards: Cards,
  detail: Detail,
  facts: Facts,
  figure: Figure,
  order: Order,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  related: Related,
  rows: Rows,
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
