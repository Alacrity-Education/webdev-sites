import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { PreparationBlock, PreparationTeaser } from './Preparation'
import { Facts, Gallery, List, Photo, Text } from './Simple'
import { TestsBlock, TestsTeaser } from './Tests'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  contact: Contact,
  facts: Facts,
  gallery: Gallery,
  list: List,
  photo: Photo,
  preparation: PreparationBlock,
  preparationTeaser: PreparationTeaser,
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
