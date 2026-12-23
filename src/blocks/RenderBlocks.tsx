import React from 'react'
import type { Block } from '@/types'
import { About } from './About'
import { Bottles } from './Bottles'
import { Facts } from './Facts'
import { Groups } from './Groups'
import { Notice } from './Notice'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Range } from './Range'
import { Story } from './Story'
import { Visit } from './Visit'
import { WineList } from './WineList'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  about: About,
  bottles: Bottles,
  facts: Facts,
  groups: Groups,
  notice: Notice,
  placeholder: Placeholder,
  products: Products,
  range: Range,
  story: Story,
  visit: Visit,
  winelist: WineList,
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
