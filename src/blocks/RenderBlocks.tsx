import React from 'react'
import type { Block } from '@/types'
import { Compare, Related, UValues } from './Bars'
import { ContactBand } from './ContactBand'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Catalog, Groups } from './Groups'
import { Materials } from './Materials'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  catalog: Catalog,
  compare: Compare,
  contact: ContactBand,
  facts: Facts,
  gallery: Gallery,
  groups: Groups,
  materials: Materials,
  placeholder: Placeholder,
  prose: Prose,
  related: Related,
  uvalues: UValues,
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
