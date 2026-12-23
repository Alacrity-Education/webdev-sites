import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Company, ContactStrip, Offer } from './Contact'
import { Facts } from './Facts'
import { Items } from './Items'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { SystemCards, SystemSheet, SystemTable } from './Systems'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  company: Company,
  contactStrip: ContactStrip,
  facts: Facts,
  items: Items,
  offer: Offer,
  placeholder: Placeholder,
  prose: Prose,
  systemCards: SystemCards,
  systemSheet: SystemSheet,
  systemTable: SystemTable,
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
