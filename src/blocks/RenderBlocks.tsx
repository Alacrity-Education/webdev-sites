import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Certificate } from './Certificate'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Organisation } from './Organisation'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Services } from './Services'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  certificate: Certificate,
  columns: Columns,
  facts: Facts,
  gallery: Gallery,
  organisation: Organisation,
  placeholder: Placeholder,
  points: Points,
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
