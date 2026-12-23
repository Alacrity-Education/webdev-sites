import React from 'react'
import type { Block } from '@/types'
import { ContactList } from './ContactList'
import { Facts } from './Facts'
import { Figures } from './Figures'
import { Groups } from './Groups'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Sills } from './Sills'
import { Systems } from './Systems'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contactList: ContactList,
  facts: Facts,
  figures: Figures,
  groups: Groups,
  offer: Offer,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  sills: Sills,
  systems: Systems,
  visit: Visit,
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
