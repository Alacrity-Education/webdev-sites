import React from 'react'
import type { Block } from '@/types'
import { Accounts } from './Accounts'
import { Archive } from './Archive'
import { Entries } from './Entries'
import { Events } from './Events'
import { Facts } from './Facts'
import { Files } from './Files'
import { Links } from './Links'
import { Names } from './Names'
import { News } from './News'
import { Office } from './Office'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Steps } from './Steps'
import { Tasks } from './Tasks'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  accounts: Accounts,
  archive: Archive,
  entries: Entries,
  events: Events,
  facts: Facts,
  files: Files,
  links: Links,
  names: Names,
  news: News,
  office: Office,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  steps: Steps,
  tasks: Tasks,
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
