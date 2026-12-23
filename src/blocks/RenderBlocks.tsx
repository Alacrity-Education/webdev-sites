import React from 'react'
import type { Block } from '@/types'
import { Cards } from './Cards'
import { Columns } from './Columns'
import { Faq } from './Faq'
import { Links } from './Links'
import { Phones } from './Phones'
import { Placeholders } from './Placeholders'
import { Prices } from './Prices'
import { Service } from './Service'
import { Shops } from './Shops'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  cards: Cards,
  columns: Columns,
  faq: Faq,
  links: Links,
  phones: Phones,
  placeholders: Placeholders,
  prices: Prices,
  service: Service,
  shops: Shops,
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
