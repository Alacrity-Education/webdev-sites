import React from 'react'
import type { Block, Lang } from '@/types'
import { Facts } from './Facts'
import { Feature } from './Feature'
import { Grades } from './Grades'
import { List } from './List'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Sorts } from './Sorts'

/** `blockType` in content/pages → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  feature: Feature,
  grades: Grades,
  list: List,
  order: Order,
  placeholder: Placeholder,
  prose: Prose,
  sorts: Sorts,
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
