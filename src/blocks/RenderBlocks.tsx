import React from 'react'
import type { Block } from '@/types'
import { Announcements } from './Announcements'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Letters } from './Letters'
import { Notice } from './Notice'
import { Placeholder } from './Placeholder'
import { Ponds } from './Ponds'
import { Prices } from './Prices'
import { Prose } from './Prose'
import { Split } from './Split'
import { Stats } from './Stats'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  announcements: Announcements,
  facts: Facts,
  gallery: Gallery,
  letters: Letters,
  notice: Notice,
  placeholder: Placeholder,
  ponds: Ponds,
  prices: Prices,
  prose: Prose,
  split: Split,
  stats: Stats,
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
