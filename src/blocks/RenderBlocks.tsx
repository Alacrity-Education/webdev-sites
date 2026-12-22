import React from 'react'
import type { Block } from '@/types'
import { Ask, Contact } from './Contact'
import { Article, Facts, Note } from './Info'
import { Models } from './Models'
import { German, Measure, Steps } from './Order'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  article: Article as AnyBlock,
  ask: Ask,
  contact: Contact,
  facts: Facts as AnyBlock,
  german: German as AnyBlock,
  measure: Measure as AnyBlock,
  models: Models,
  note: Note as AnyBlock,
  steps: Steps as AnyBlock,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
