import React from 'react'
import type { Block } from '@/types'
import { Boards } from './Boards'
import { Facts } from './Facts'
import { Firms } from './Firms'
import { Offer } from './Offer'
import { Place } from './Place'
import { Placeholder } from './Placeholder'
import { Print } from './Print'
import { Prose } from './Prose'
import { Release } from './Release'
import { Work } from './Work'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  boards: Boards,
  facts: Facts,
  firms: Firms,
  offer: Offer,
  place: Place,
  placeholder: Placeholder,
  print: Print,
  prose: Prose,
  release: Release,
  work: Work,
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
