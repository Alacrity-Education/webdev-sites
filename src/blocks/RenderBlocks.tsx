import React from 'react'
import type { Block, Locale } from '@/types'
import { Album } from './Album'
import { Facts } from './Facts'
import { Links } from './Links'
import { Logos } from './Logos'
import { Notice } from './Notice'
import { Office } from './Office'
import { Pits } from './Pits'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { SortScale } from './SortScale'
import { SortTable } from './SortTable'
import { Split } from './Split'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  facts: Facts,
  links: Links,
  logos: Logos,
  notice: Notice,
  office: Office,
  pits: Pits,
  placeholder: Placeholder,
  prose: Prose,
  sortScale: SortScale,
  sortTable: SortTable,
  split: Split,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; locale: Locale }> = ({ blocks, locale }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} locale={locale} />
    })}
  </>
)
