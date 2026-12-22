import React from 'react'
import type { Block } from '@/types'
import { Catalog, Documents, Estimate, Facts, Partners, PartnersShort, Parts, Places, Representatives, Split, Strips, Swatches } from './blocks'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  documents: Documents,
  estimate: Estimate,
  facts: Facts,
  partners: Partners,
  partnersShort: PartnersShort,
  parts: Parts,
  placeholder: Placeholder,
  places: Places,
  prose: Prose,
  representatives: Representatives,
  split: Split,
  strips: Strips,
  swatches: Swatches,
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
