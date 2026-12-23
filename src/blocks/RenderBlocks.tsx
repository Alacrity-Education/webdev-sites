import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { Jobs } from './Jobs'
import { Letters } from './Letters'
import { Places } from './Places'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Tariffs } from './Tariffs'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contact: Contact,
  jobs: Jobs,
  letters: Letters,
  placeholder: Placeholder,
  places: Places,
  prose: Prose,
  tariffs: Tariffs,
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
