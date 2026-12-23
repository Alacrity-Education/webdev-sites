import React from 'react'
import type { Block } from '@/types'
import { ContactBand } from './ContactBand'
import { Facts } from './Facts'
import { Figures } from './Figures'
import { Gallery } from './Gallery'
import { Links } from './Links'
import { Motto } from './Motto'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Schedule } from './Schedule'
import { Services } from './Services'
import { Source } from './Source'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contact: ContactBand,
  facts: Facts,
  figures: Figures,
  gallery: Gallery,
  links: Links,
  motto: Motto,
  placeholder: Placeholder,
  prose: Prose,
  schedule: Schedule,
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
