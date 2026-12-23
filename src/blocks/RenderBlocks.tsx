import React from 'react'
import type { Block } from '@/types'
import { Audience } from './Audience'
import { Clients } from './Clients'
import { Compare } from './Compare'
import { ContactBand } from './ContactBand'
import { Documents } from './Documents'
import { Facts } from './Facts'
import { Parts } from './Parts'
import { Placeholder } from './Placeholder'
import { PortfolioBlock } from './PortfolioBlock'
import { Prose } from './Prose'
import { Protect } from './Protect'
import { Tiles } from './Tiles'
import { Where } from './Where'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  audience: Audience,
  clients: Clients,
  compare: Compare,
  contact: ContactBand,
  documents: Documents,
  facts: Facts,
  parts: Parts,
  placeholder: Placeholder,
  portfolio: PortfolioBlock,
  prose: Prose,
  protect: Protect,
  tiles: Tiles,
  where: Where,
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
