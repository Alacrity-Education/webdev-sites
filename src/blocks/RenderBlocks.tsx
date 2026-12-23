import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Finder } from './Finder'
import { Makes } from './Makes'
import { Notice } from './Notice'
import { Picks } from './Picks'
import { Placeholder } from './Placeholder'
import { Plants } from './Plants'
import { Prose } from './Prose'
import { Recipe } from './Recipe'
import { Scents } from './Scents'
import { Shelf } from './Shelf'
import { Split } from './Split'
import { Steps } from './Steps'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  finder: Finder,
  makes: Makes,
  notice: Notice,
  picks: Picks,
  placeholder: Placeholder,
  plants: Plants,
  prose: Prose,
  recipe: Recipe,
  scents: Scents,
  shelf: Shelf,
  split: Split,
  steps: Steps,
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
