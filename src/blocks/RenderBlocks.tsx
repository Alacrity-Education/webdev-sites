import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Chart } from './Chart'
import { Facts } from './Facts'
import { Files } from './Files'
import { Goods } from './Goods'
import { Offer } from './Offer'
import { Parts } from './Parts'
import { Placeholder } from './Placeholder'
import { Profiles } from './Profiles'
import { Prose } from './Prose'
import { Specs } from './Specs'
import { Split } from './Split'
import { Table } from './Table'
import { Widths } from './Widths'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  chart: Chart,
  facts: Facts,
  files: Files,
  goods: Goods,
  offer: Offer,
  parts: Parts,
  placeholder: Placeholder,
  profiles: Profiles,
  prose: Prose,
  specs: Specs,
  split: Split,
  table: Table,
  widths: Widths,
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
