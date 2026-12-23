import React from 'react'
import type { Block } from '@/types'
import { About } from './About'
import { Canopies } from './Canopies'
import { Finishes } from './Finishes'
import { OfferBlock } from './OfferBlock'
import { Pergolas } from './Pergolas'
import { Placeholder } from './Placeholder'
import { Source } from './Source'

const blocks = { about: About, canopies: Canopies, finishes: Finishes, offer: OfferBlock, pergolas: Pergolas, placeholder: Placeholder, source: Source }

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks: list }) => (
  <>
    {list.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType as keyof typeof blocks] as React.FC<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`Unknown block "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
