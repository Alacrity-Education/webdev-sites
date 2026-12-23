import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Ask } from './Ask'
import { Facts } from './Facts'
import { Figures } from './Figures'
import { Jump } from './Jump'
import { Placeholder } from './Placeholder'
import { Rooms } from './Rooms'
import { Steps } from './Steps'
import { Stock } from './Stock'
import { Structure } from './Structure'
import { Text } from './Text'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  ask: Ask,
  facts: Facts,
  figures: Figures,
  jump: Jump,
  placeholder: Placeholder,
  rooms: Rooms,
  steps: Steps,
  stock: Stock,
  structure: Structure,
  text: Text,
  works: Works,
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
