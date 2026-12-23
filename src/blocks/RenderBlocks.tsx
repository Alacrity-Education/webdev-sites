import React from 'react'
import type { Block } from '@/types'
import { Contact, Emails, List, Offer, Places, Visit } from './Places'
import { Brands, Gallery, Placeholder, Quotes, Shelves, Steps } from './Simple'

const BLOCKS: Record<string, React.ElementType> = {
  places: Places,
  visit: Visit,
  contact: Contact,
  emails: Emails,
  offer: Offer,
  list: List,
  shelves: Shelves,
  steps: Steps,
  quotes: Quotes,
  brands: Brands,
  gallery: Gallery,
  placeholder: Placeholder,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
