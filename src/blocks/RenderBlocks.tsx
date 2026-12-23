import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Areas } from './Areas'
import { Call } from './Call'
import { Catalog } from './Catalog'
import { Duo } from './Duo'
import { Facts } from './Facts'
import { Groups } from './Groups'
import { Links } from './Links'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Quotes } from './Quotes'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  areas: Areas,
  call: Call,
  catalog: Catalog,
  duo: Duo,
  facts: Facts,
  groups: Groups,
  links: Links,
  placeholder: Placeholder,
  prose: Prose,
  quotes: Quotes,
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
