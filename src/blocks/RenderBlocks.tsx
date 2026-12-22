import React from 'react'
import type { Block, Lang } from '@/types'
import { Hero } from './Hero'
import { Booking, Contact, Directions, Gallery, Gap, Quotes, Rates, Split } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  booking: Booking,
  contact: Contact,
  directions: Directions,
  gallery: Gallery,
  gap: Gap,
  hero: Hero as AnyBlock,
  quotes: Quotes,
  rates: Rates,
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
