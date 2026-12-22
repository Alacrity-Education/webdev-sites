import React from 'react'
import type { Block, Lang } from '@/types'
import { Contact } from './Contact'
import { Hero, Uses } from './Home'
import { Items } from './Items'
import { Facts, Gap, Links, List, PageList, Photos, TextBlock } from './Plain'
import { ProductBody, Products, ProductTable } from './Products'

type Props = { lang: Lang } & Record<string, unknown>

// Each block reads its own fields from content/pages/*.json.
const blocks = {
  hero: Hero,
  uses: Uses,
  facts: Facts,
  text: TextBlock,
  list: List,
  links: Links,
  gap: Gap,
  items: Items,
  pageList: PageList,
  photos: Photos,
  products: Products,
  productTable: ProductTable,
  product: ProductBody,
  contact: Contact,
} as unknown as Record<string, React.ComponentType<Props>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks: list, lang }) => (
  <>
    {list.map(({ blockType, ...fields }, i) => {
      const Component = blocks[blockType]
      if (!Component) throw new Error(`Unknown block "${blockType}"`)
      return <Component key={i} {...fields} lang={lang} />
    })}
  </>
)
