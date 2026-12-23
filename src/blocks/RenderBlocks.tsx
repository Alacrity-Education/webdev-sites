import React from 'react'
import type { Block, Lang } from '@/types'
import { Engines } from './Engines'
import { Facts } from './Facts'
import { Index } from './Index'
import { Parts } from './Parts'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Split } from './Split'
import { Times } from './Times'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  engines: Engines,
  facts: Facts,
  index: Index,
  parts: Parts,
  placeholder: Placeholder,
  prose: Prose,
  split: Split,
  times: Times,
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
