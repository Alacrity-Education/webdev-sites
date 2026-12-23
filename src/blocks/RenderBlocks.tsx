import React from 'react'
import type { Block, Lang } from '@/types'
import { Hero } from './Hero'
import { Booking, Cards, Contact, Event, Facts, Gallery, Gap, Houses, Lists, Offers, Program, Prose, Split } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  booking: Booking,
  cards: Cards,
  contact: Contact,
  event: Event,
  facts: Facts,
  gallery: Gallery,
  gap: Gap,
  hero: Hero as AnyBlock,
  houses: Houses,
  lists: Lists,
  offers: Offers,
  program: Program,
  prose: Prose,
  split: Split,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
