import React from 'react'
import type { Block } from '@/types'
import { Offer, Places } from './Contact'
import { Facts } from './Facts'
import { Items } from './Items'
import { Placeholder } from './Placeholder'
import { ProductGrid, Works } from './Products'
import { GlassTable, ProfileSheets, ProfileTable } from './Profiles'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  glassTable: GlassTable,
  items: Items,
  offer: Offer,
  placeholder: Placeholder,
  places: Places,
  productGrid: ProductGrid,
  profileSheets: ProfileSheets,
  profileTable: ProfileTable,
  prose: Prose,
  works: Works,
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
