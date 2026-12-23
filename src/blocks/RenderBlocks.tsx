import React from 'react'
import type { Block, Lang } from '@/types'
import { Album } from './Album'
import { Areas } from './Areas'
import { Boards } from './Boards'
import { Catalog } from './Catalog'
import { ContactBlock } from './ContactBlock'
import { Facts } from './Facts'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  areas: Areas,
  boards: Boards,
  catalog: Catalog,
  contact: ContactBlock,
  facts: Facts,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  split: Split,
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
