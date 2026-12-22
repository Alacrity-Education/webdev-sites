import React from 'react'
import type { Block } from '@/types'
import { Ask, Contact } from './Contact'
import { Basalt, Documents, Figures } from './Data'
import { Missing, Photos, Ranges, Split, Timeline, Works } from './Simple'
import { Aggregates, Dressed, Sawn } from './Stone'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  aggregates: Aggregates,
  ask: Ask,
  basalt: Basalt,
  contact: Contact,
  documents: Documents,
  dressed: Dressed,
  figures: Figures,
  missing: Missing,
  photos: Photos,
  ranges: Ranges,
  sawn: Sawn,
  split: Split,
  timeline: Timeline,
  works: Works,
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
