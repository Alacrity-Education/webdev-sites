import React from 'react'
import type { Block } from '@/types'
import { ContactCard } from './ContactCard'
import { Opening } from './Opening'
import { Facts, Modules, Names, PhotoText, Rows, Tests, Text } from './Simple'
import { WorkCards, WorkIndex, Works } from './Works'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  contactCard: ContactCard,
  facts: Facts as AnyBlock,
  modules: Modules as AnyBlock,
  names: Names as AnyBlock,
  opening: Opening as AnyBlock,
  photoText: PhotoText as AnyBlock,
  rows: Rows as AnyBlock,
  tests: Tests as AnyBlock,
  text: Text as AnyBlock,
  workCards: WorkCards as AnyBlock,
  workIndex: WorkIndex as AnyBlock,
  works: Works as AnyBlock,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
