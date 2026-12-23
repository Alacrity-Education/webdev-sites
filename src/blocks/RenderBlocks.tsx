import React from 'react'
import type { Block } from '@/types'
import { Categories } from './Categories'
import { Contact } from './Contact'
import { Equipment, EquipmentIndex } from './Equipment'
import { Events } from './Events'
import { Gallery } from './Gallery'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  categories: Categories,
  contact: Contact,
  equipment: Equipment,
  equipmentIndex: EquipmentIndex,
  events: Events,
  gallery: Gallery,
  offer: Offer,
  placeholder: Placeholder,
  prose: Prose,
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
