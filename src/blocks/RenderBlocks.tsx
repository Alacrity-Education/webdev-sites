import React from 'react'
import type { Block } from '@/types'
import { Opening } from './Opening'
import { Scheme } from './Scheme'
import { Contact, PaperList, Papers, Rows, Text } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  contact: Contact as AnyBlock,
  opening: Opening as AnyBlock,
  paperList: PaperList as AnyBlock,
  papers: Papers as AnyBlock,
  rows: Rows as AnyBlock,
  scheme: Scheme as AnyBlock,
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
