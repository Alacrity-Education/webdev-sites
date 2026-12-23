import React from 'react'
import type { Block } from '@/types'
import { Acts, Approval, ContactCard, Counties, Facts, Modules, Names, Order } from './blocks'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  acts: Acts,
  approval: Approval,
  contactCard: ContactCard,
  counties: Counties,
  facts: Facts,
  modules: Modules,
  names: Names,
  order: Order,
  placeholder: Placeholder,
  prose: Prose,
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
