import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Catalog } from './Catalog'
import { Facts } from './Facts'
import { Goods } from './Goods'
import { Logos } from './Logos'
import { Machines } from './Machines'
import { Placeholder } from './Placeholder'
import { Places } from './Places'
import { Prose } from './Prose'
import { Split } from './Split'
import { Timeline } from './Timeline'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  catalog: Catalog,
  facts: Facts,
  goods: Goods,
  logos: Logos,
  machines: Machines,
  placeholder: Placeholder,
  places: Places,
  prose: Prose,
  split: Split,
  timeline: Timeline,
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
