import React from 'react'
import type { Block } from '@/types'
import { About } from './About'
import { Contact } from './Contact'
import { Results } from './Results'
import { Facts, List, Placeholder, Text } from './Simple'
import { TestsBlock, TestsTeaser } from './Tests'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  about: About,
  contact: Contact,
  facts: Facts,
  list: List,
  placeholder: Placeholder,
  results: Results,
  tests: TestsBlock,
  testsTeaser: TestsTeaser,
  text: Text,
  visit: Visit,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
