import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Cards } from './Cards'
import { Chooser } from './Chooser'
import { Colours } from './Colours'
import { Company, ContactStrip, Offer } from './Contact'
import { Facts } from './Facts'
import { Items } from './Items'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { SeriesSheet, SeriesTable } from './Series'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  cards: Cards,
  chooser: Chooser,
  colours: Colours,
  company: Company,
  contactStrip: ContactStrip,
  facts: Facts,
  items: Items,
  offer: Offer,
  placeholder: Placeholder,
  prose: Prose,
  seriesSheet: SeriesSheet,
  seriesTable: SeriesTable,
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
