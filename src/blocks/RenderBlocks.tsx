import React from 'react'
import type { Block, Lang } from '@/types'
import { Ask } from './Ask'
import { Facts } from './Facts'
import { Services } from './Services'
import { Split } from './Split'
import { Works } from './Works'

/** `blockType` in content/pages → component. The other fields are the component's props. */
const BLOCKS = { ask: Ask, facts: Facts, services: Services, split: Split, works: Works } as unknown as Record<
  string,
  React.ComponentType<Record<string, unknown>>
>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} lang={lang} {...props} />
    })}
  </>
)
