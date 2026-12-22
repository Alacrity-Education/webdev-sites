import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Catalog } from './Catalog'
import { Compare } from './Compare'
import { Facts } from './Facts'
import { Jump } from './Jump'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  catalog: Catalog,
  compare: Compare,
  facts: Facts,
  jump: Jump,
  placeholder: Placeholder,
  prose: Prose,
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
