import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Catalog } from './Catalog'
import { Compare } from './Compare'
import { Dew } from './Dew'
import { Facts } from './Facts'
import { Glossary } from './Glossary'
import { Jump } from './Jump'
import { Order } from './Order'
import { Partners } from './Partners'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Profiles } from './Profiles'
import { Prose } from './Prose'
import { Showrooms } from './Showrooms'
import { Specs } from './Specs'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  catalog: Catalog,
  compare: Compare,
  dew: Dew,
  facts: Facts,
  glossary: Glossary,
  jump: Jump,
  order: Order,
  partners: Partners,
  placeholder: Placeholder,
  points: Points,
  profiles: Profiles,
  prose: Prose,
  showrooms: Showrooms,
  specs: Specs,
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
