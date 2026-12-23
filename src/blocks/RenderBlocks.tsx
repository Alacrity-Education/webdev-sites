import React from 'react'
import type { Block } from '@/types'
import { Columns } from './Columns'
import { Detail } from './Detail'
import { Facts } from './Facts'
import { Map } from './Map'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Safety } from './Safety'
import { Services } from './Services'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  columns: Columns,
  detail: Detail,
  facts: Facts,
  map: Map,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  safety: Safety,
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
