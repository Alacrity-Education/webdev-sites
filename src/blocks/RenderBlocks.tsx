import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Phones } from './Phones'
import { Places } from './Places'
import { Products } from './Products'
import { Profile } from './Profile'
import { Split } from './Split'
import { Spots } from './Spots'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  placeholder: Placeholder,
  phones: Phones,
  places: Places,
  products: Products,
  profile: Profile,
  split: Split,
  spots: Spots,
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
