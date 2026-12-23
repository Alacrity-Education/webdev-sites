import React from 'react'
import type { Block } from '@/types'
import { Anatomy } from './Anatomy'
import { Columns } from './Columns'
import { CropSplit } from './CropSplit'
import { DomainCards, Picker } from './Domains'
import { Facts } from './Facts'
import { Finder } from './Finder'
import { Models } from './Models'
import { Offer } from './Offer'
import { Parts } from './Parts'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  anatomy: Anatomy,
  columns: Columns,
  crop: CropSplit,
  domains: DomainCards,
  facts: Facts,
  finder: Finder,
  models: Models,
  offer: Offer,
  parts: Parts,
  picker: Picker,
  prose: Prose,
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
