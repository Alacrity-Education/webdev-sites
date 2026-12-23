import React from 'react'
import type { Block } from '@/types'
import { Articles } from './Articles'
import { Contact } from './Contact'
import { Models } from './Models'
import { Offer, OfferEnded } from './Offer'
import { Gallery, Goods, Placeholder, Services, Split, Text, Tiles } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  articles: Articles,
  contact: Contact,
  ended: OfferEnded,
  gallery: Gallery as AnyBlock,
  goods: Goods as AnyBlock,
  models: Models,
  offer: Offer,
  placeholder: Placeholder as AnyBlock,
  services: Services as AnyBlock,
  split: Split as AnyBlock,
  text: Text as AnyBlock,
  tiles: Tiles as AnyBlock,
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
