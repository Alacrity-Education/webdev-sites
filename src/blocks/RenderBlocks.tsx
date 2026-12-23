import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Brands } from './Brands'
import { Catalog } from './Catalog'
import { Categories } from './Categories'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Grains } from './Grains'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Places } from './Places'
import { Prose } from './Prose'
import { Quote } from './Quote'
import { Search } from './Search'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  brands: Brands,
  catalog: Catalog,
  categories: Categories,
  columns: Columns,
  facts: Facts,
  grains: Grains,
  offer: Offer,
  placeholder: Placeholder,
  places: Places,
  prose: Prose,
  quote: Quote,
  search: Search,
  split: Split,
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
