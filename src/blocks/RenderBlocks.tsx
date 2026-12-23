import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Facts } from './Facts'
import { Lists } from './Lists'
import { PhotoText } from './PhotoText'
import { Placeholder } from './Placeholder'
import { Rows } from './Rows'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  facts: Facts,
  lists: Lists,
  photoText: PhotoText,
  placeholder: Placeholder,
  rows: Rows,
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
