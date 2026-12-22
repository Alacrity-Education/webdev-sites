import React from 'react'
import type { Block, Lang } from '@/types'
import { Album } from './Album'
import { Catalog } from './Catalog'
import { Colours, ColourStrip } from './Colours'
import { Compare } from './Compare'
import { ContactBlock } from './ContactBlock'
import { Facts } from './Facts'
import { Order } from './Order'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Range } from './Range'
import { Source } from './Source'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  catalog: Catalog,
  colours: Colours,
  colourStrip: ColourStrip,
  compare: Compare,
  contact: ContactBlock,
  facts: Facts,
  order: Order,
  placeholder: Placeholder,
  prose: Prose,
  range: Range,
  source: Source,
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
