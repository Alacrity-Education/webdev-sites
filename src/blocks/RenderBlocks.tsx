import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { Dose } from './Dose'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Rows } from './Rows'
import { Steps } from './Steps'
import { Table } from './Table'
import { Types } from './Types'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contact: Contact,
  dose: Dose,
  facts: Facts,
  gallery: Gallery,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  rows: Rows,
  steps: Steps,
  table: Table,
  types: Types,
  works: Works,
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
