import React from 'react'
import type { Block } from '@/types'
import { PreparationBlock, Results, StaffBlock, TestsBlock } from './Lab'
import { Gallery, Kinds, Text } from './Simple'
import { Cabinet, Contact, HoursBlock, Services } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  cabinet: Cabinet,
  contact: Contact,
  gallery: Gallery,
  hours: HoursBlock,
  kinds: Kinds,
  preparation: PreparationBlock,
  results: Results,
  services: Services,
  staff: StaffBlock,
  tests: TestsBlock,
  text: Text,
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
