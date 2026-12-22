import React from 'react'
import type { Block } from '@/types'
import { BoardList } from './BoardList'
import { Contact } from './Contact'
import { Duty } from './Duty'
import { Files, Register } from './Files'
import { News } from './News'
import { Paths } from './Paths'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  board: BoardList,
  contact: Contact,
  duty: Duty,
  files: Files,
  news: News,
  paths: Paths,
  placeholder: Placeholder,
  prose: Prose,
  register: Register,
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
