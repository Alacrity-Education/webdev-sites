import React from 'react'
import type { Block } from '@/types'
import { Contact, Visit } from './Clinic'
import { PriceList, PricePick } from './Prices'
import { Section } from './Section'
import { Services } from './Services'
import { Facts } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  contact: Contact,
  facts: Facts,
  priceList: PriceList,
  pricePick: PricePick,
  services: Services,
  text: Section,
  visit: Visit,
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
