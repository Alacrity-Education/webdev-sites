import React from 'react'
import type { Block, Lang } from '@/types'
import { Brands } from './Brands'
import { Facts } from './Facts'
import { Families } from './Families'
import { Notice } from './Notice'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Request } from './Request'
import { Search } from './Search'
import { StockList } from './StockList'
import { Ways } from './Ways'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  brands: Brands,
  facts: Facts,
  families: Families,
  notice: Notice,
  placeholder: Placeholder,
  prose: Prose,
  request: Request,
  search: Search,
  stock: StockList,
  ways: Ways,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
