import React from 'react'
import type { Block } from '@/types'
import { ContactBand } from './ContactBand'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Names } from './Names'
import { Offerings } from './Offerings'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Services } from './Services'
import { Source } from './Source'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contact: ContactBand,
  facts: Facts,
  gallery: Gallery,
  names: Names,
  offerings: Offerings,
  placeholder: Placeholder,
  prose: Prose,
  services: Services,
  source: Source,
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
