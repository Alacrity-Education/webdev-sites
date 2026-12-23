import React from 'react'
import type { Block } from '@/types'
import { Desks } from './Desks'
import { Facts } from './Facts'
import { Machines } from './Machines'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Services } from './Services'
import { Sizes } from './Sizes'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  desks: Desks,
  facts: Facts,
  machines: Machines,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  services: Services,
  sizes: Sizes,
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
