import React from 'react'
import type { Block, Lang } from '@/types'
import { Cards } from './Cards'
import { ContactBlock } from './ContactBlock'
import { Estimate } from './Estimate'
import { Jump } from './Jump'
import { Placeholder } from './Placeholder'
import { Product } from './Product'
import { Prose } from './Prose'
import { Steps } from './Steps'
import { Uses } from './Uses'
import { Yard } from './Yard'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  cards: Cards,
  contact: ContactBlock,
  estimate: Estimate,
  jump: Jump,
  placeholder: Placeholder,
  product: Product,
  prose: Prose,
  steps: Steps,
  uses: Uses,
  yard: Yard,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} lang={lang} {...props} />
    })}
  </>
)
