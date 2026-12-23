import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { Feature } from './Feature'
import { Packing } from './Packing'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Sizes } from './Sizes'
import { Specs } from './Specs'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contact: Contact,
  feature: Feature,
  packing: Packing,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  sizes: Sizes,
  specs: Specs,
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
