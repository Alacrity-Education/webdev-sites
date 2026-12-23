import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Catalog } from './Catalog'
import { Columns } from './Columns'
import { Documents } from './Documents'
import { Facts } from './Facts'
import { Kits } from './Kits'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Services } from './Services'
import { Split } from './Split'
import { Systems } from './Systems'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  catalog: Catalog,
  columns: Columns,
  documents: Documents,
  facts: Facts,
  kits: Kits,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  services: Services,
  split: Split,
  systems: Systems,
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
