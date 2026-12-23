import React from 'react'
import type { Block } from '@/types'
import { Bars } from './Bars'
import { Catalog } from './Catalog'
import { Compare } from './Compare'
import { Facts } from './Facts'
import { Offer } from './Offer'
import { Partners } from './Partners'
import { Placeholder } from './Placeholder'
import { Places } from './Places'
import { Profiles } from './Profiles'
import { Prose } from './Prose'
import { Source } from './Source'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  bars: Bars,
  catalog: Catalog,
  compare: Compare,
  facts: Facts,
  offer: Offer,
  partners: Partners,
  placeholder: Placeholder,
  places: Places,
  profiles: Profiles,
  prose: Prose,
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
