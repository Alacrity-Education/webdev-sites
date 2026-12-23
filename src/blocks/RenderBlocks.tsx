import React from 'react'
import type { Block } from '@/types'
import { Brands } from './Brands'
import { Catalog } from './Catalog'
import { Equipment } from './Equipment'
import { Facts } from './Facts'
import { Finder } from './Finder'
import { Grid } from './Grid'
import { Locations } from './Locations'
import { Notice } from './Notice'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Services } from './Services'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  brands: Brands,
  catalog: Catalog,
  equipment: Equipment,
  facts: Facts,
  finder: Finder,
  grid: Grid,
  locations: Locations,
  notice: Notice,
  placeholder: Placeholder,
  prose: Prose,
  services: Services,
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
