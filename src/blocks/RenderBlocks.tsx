import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Finder } from './Finder'
import { Groups } from './Groups'
import { Models } from './Models'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Range } from './Range'
import { Workshop } from './Workshop'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  finder: Finder,
  groups: Groups,
  models: Models,
  placeholder: Placeholder,
  prose: Prose,
  range: Range,
  workshop: Workshop,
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
