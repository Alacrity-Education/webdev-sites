import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Areas } from './Areas'
import { Catalog } from './Catalog'
import { Columns } from './Columns'
import { Facts } from './Facts'
import { Figure } from './Figure'
import { Jump } from './Jump'
import { Pager } from './Pager'
import { Pair } from './Pair'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Register } from './Register'
import { Services } from './Services'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  areas: Areas,
  catalog: Catalog,
  columns: Columns,
  facts: Facts,
  figure: Figure,
  jump: Jump,
  pager: Pager,
  pair: Pair,
  placeholder: Placeholder,
  prose: Prose,
  register: Register,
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
