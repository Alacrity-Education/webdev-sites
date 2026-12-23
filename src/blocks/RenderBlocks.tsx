import React from 'react'
import type { Block } from '@/types'
import { Address } from './Address'
import { Cards } from './Cards'
import { Feature } from './Feature'
import { Gallery } from './Gallery'
import { PhoneList } from './PhoneList'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Situations } from './Situations'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  address: Address,
  cards: Cards,
  feature: Feature,
  gallery: Gallery,
  phones: PhoneList,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  situations: Situations,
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
