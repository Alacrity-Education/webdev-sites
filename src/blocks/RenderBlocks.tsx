import React from 'react'
import type { Block } from '@/types'
import { Banner } from './Banner'
import { Catalog } from './Catalog'
import { Facts } from './Facts'
import { Notice } from './Notice'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { PriceList } from './PriceList'
import { Products } from './Products'
import { Prose } from './Prose'
import { Split } from './Split'
import { Strip } from './Strip'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  banner: Banner,
  catalog: Catalog,
  facts: Facts,
  notice: Notice,
  photos: Photos,
  placeholder: Placeholder,
  priceList: PriceList,
  products: Products,
  prose: Prose,
  split: Split,
  strip: Strip,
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
