import React from 'react'
import type { Block } from '@/types'
import { AllModels } from './AllModels'
import { Departments } from './Departments'
import { Facts } from './Facts'
import { Kinds } from './Kinds'
import { Materials } from './Materials'
import { Models } from './Models'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Product } from './Product'
import { Search } from './Search'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  allModels: AllModels,
  departments: Departments,
  facts: Facts,
  kinds: Kinds,
  materials: Materials,
  models: Models,
  offer: Offer,
  placeholder: Placeholder,
  product: Product,
  search: Search,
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
