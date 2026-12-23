import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Cards } from './Cards'
import { Certificates } from './Certificates'
import { Currents } from './Currents'
import { Facts } from './Facts'
import { Galleries } from './Galleries'
import { Lists } from './Lists'
import { Placeholder } from './Placeholder'
import { Products } from './Products'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  cards: Cards,
  certificates: Certificates,
  currents: Currents,
  facts: Facts,
  galleries: Galleries,
  lists: Lists,
  placeholder: Placeholder,
  products: Products,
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
