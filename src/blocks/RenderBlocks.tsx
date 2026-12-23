import React from 'react'
import type { Block } from '@/types'
import { Conditions } from './Conditions'
import { ContactCard } from './ContactCard'
import { ContactData } from './ContactData'
import { Gallery } from './Gallery'
import { PriceList } from './PriceList'
import { Season } from './Season'
import { Strip } from './Strip'
import { Variants } from './Variants'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  conditions: Conditions,
  contactCard: ContactCard,
  contactData: ContactData,
  gallery: Gallery,
  priceList: PriceList,
  season: Season,
  strip: Strip,
  variants: Variants,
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
