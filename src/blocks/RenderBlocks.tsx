import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Lists } from './Lists'
import { Offer } from './Offer'
import { PhotoText } from './PhotoText'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Questions } from './Questions'
import { Rows } from './Rows'
import { Steps } from './Steps'
import { Table } from './Table'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  gallery: Gallery,
  lists: Lists,
  offer: Offer,
  photoText: PhotoText,
  placeholder: Placeholder,
  prose: Prose,
  questions: Questions,
  rows: Rows,
  steps: Steps,
  table: Table,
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
