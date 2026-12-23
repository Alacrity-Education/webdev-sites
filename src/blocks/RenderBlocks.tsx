import React from 'react'
import type { Block } from '@/types'
import { Catalog } from './Catalog'
import { Categories } from './Categories'
import { ContactBand } from './ContactBand'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { References } from './References'
import { ServiceGroups } from './ServiceGroups'
import { ServiceList } from './ServiceList'
import { Split } from './Split'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  categories: Categories,
  contact: ContactBand,
  facts: Facts,
  placeholder: Placeholder,
  prose: Prose,
  references: References,
  serviceGroups: ServiceGroups,
  serviceList: ServiceList,
  split: Split,
  steps: Steps,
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
