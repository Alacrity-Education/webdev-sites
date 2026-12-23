import React from 'react'
import type { Block } from '@/types'
import { Catalog } from './Catalog'
import { Categories } from './Categories'
import { ContactBand } from './ContactBand'
import { Facts } from './Facts'
import { Links } from './Links'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { ServiceList } from './ServiceList'
import { Split } from './Split'
import { Street } from './Street'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  categories: Categories,
  contact: ContactBand,
  facts: Facts,
  links: Links,
  placeholder: Placeholder,
  prose: Prose,
  serviceList: ServiceList,
  split: Split,
  street: Street,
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
