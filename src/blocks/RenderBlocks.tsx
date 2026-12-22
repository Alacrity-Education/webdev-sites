import React from 'react'
import type { Block, Lang } from '@/types'
import { Entries, Facts, Languages, Placeholder, Prose, Rooms, Steps } from './blocks'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  entries: Entries,
  facts: Facts,
  languages: Languages,
  placeholder: Placeholder,
  prose: Prose,
  rooms: Rooms,
  steps: Steps,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
