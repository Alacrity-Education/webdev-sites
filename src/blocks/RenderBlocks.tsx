import React from 'react'
import type { Block, Lang } from '@/types'
import { Address } from './Address'
import { Lists } from './Lists'
import { Notes } from './Notes'
import { Offer } from './Offer'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Treatments } from './Treatments'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  address: Address,
  lists: Lists,
  notes: Notes,
  offer: Offer,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  treatments: Treatments,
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
