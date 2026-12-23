import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Groups } from './Groups'
import { Models } from './Models'
import { Offer } from './Offer'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Search } from './Search'
import { Split } from './Split'
import { Swatches } from './Swatches'
import { Tiles } from './Tiles'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  groups: Groups,
  models: Models,
  offer: Offer,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  search: Search,
  split: Split,
  swatches: Swatches,
  tiles: Tiles,
  visit: Visit,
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
