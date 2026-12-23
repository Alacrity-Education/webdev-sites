import React from 'react'
import type { Block } from '@/types'
import { Articles } from './Articles'
import { Facts } from './Facts'
import { Finishes } from './Finishes'
import { Fleet } from './Fleet'
import { Missing } from './Missing'
import { Offer } from './Offer'
import { Photos } from './Photos'
import { Place } from './Place'
import { Prose } from './Prose'
import { Split } from './Split'
import { Trades } from './Trades'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  articles: Articles,
  facts: Facts,
  finishes: Finishes,
  fleet: Fleet,
  missing: Missing,
  offer: Offer,
  photos: Photos,
  place: Place,
  prose: Prose,
  split: Split,
  trades: Trades,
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
