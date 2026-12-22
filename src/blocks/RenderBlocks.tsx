import React from 'react'
import type { Block, Lang } from '@/types'
import { Clients } from './Clients'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Places } from './Places'
import { Prose } from './Prose'
import { Range } from './Range'
import { Shelf } from './Shelf'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  clients: Clients,
  facts: Facts,
  placeholder: Placeholder,
  places: Places,
  prose: Prose,
  range: Range,
  shelf: Shelf,
  split: Split,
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
