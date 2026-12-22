import React from 'react'
import type { Block } from '@/types'
import { Hero } from './Hero'
import { Booking, Cards, Contact, Facts, Gallery, Gap, Lists, Rates, Sights, Split } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  booking: Booking,
  cards: Cards,
  contact: Contact,
  facts: Facts,
  gallery: Gallery,
  gap: Gap,
  hero: Hero as AnyBlock,
  lists: Lists,
  rates: Rates,
  sights: Sights,
  split: Split,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
