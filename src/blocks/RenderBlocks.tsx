import React from 'react'
import type { Block } from '@/types'
import { Banner } from './Banner'
import { Brands } from './Brands'
import { Categories } from './Categories'
import { Placeholder } from './Placeholder'
import { Posts } from './Posts'
import { Products } from './Products'
import { Prose } from './Prose'
import { Reasons } from './Reasons'
import { Request } from './Request'
import { Search } from './Search'
import { Split } from './Split'
import { Steps } from './Steps'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  banner: Banner,
  brands: Brands,
  categories: Categories,
  placeholder: Placeholder,
  posts: Posts,
  products: Products,
  prose: Prose,
  reasons: Reasons,
  request: Request,
  search: Search,
  split: Split,
  steps: Steps,
  visit: Visit,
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
