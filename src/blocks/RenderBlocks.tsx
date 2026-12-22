import React from 'react'
import type { Block, Lang } from '@/types'
import { Hero } from './Hero'
import { OfferDetails, Offers } from './Offers'
import { Booking, Contact, Directions, Facts, Gallery, Gap, Quotes, Rates, Sights, Split } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  booking: Booking,
  contact: Contact,
  directions: Directions,
  facts: Facts,
  gallery: Gallery,
  gap: Gap,
  hero: Hero as AnyBlock,
  offerDetails: OfferDetails,
  offers: Offers,
  quotes: Quotes,
  rates: Rates,
  sights: Sights,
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
