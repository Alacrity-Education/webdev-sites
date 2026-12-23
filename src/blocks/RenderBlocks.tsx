import React from 'react'
import type { Block } from '@/types'
import { Offices } from './Offices'
import { Opening } from './Opening'
import { Cards, Documents, Facts, Figures, Groups, Names, PhotoText, Rows, Text } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  cards: Cards as AnyBlock,
  documents: Documents as AnyBlock,
  facts: Facts as AnyBlock,
  figures: Figures as AnyBlock,
  groups: Groups as AnyBlock,
  names: Names as AnyBlock,
  offices: Offices,
  opening: Opening as AnyBlock,
  photoText: PhotoText as AnyBlock,
  rows: Rows as AnyBlock,
  text: Text as AnyBlock,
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
