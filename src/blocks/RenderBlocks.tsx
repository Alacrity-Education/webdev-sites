import React from 'react'
import type { Block, Lang } from '@/types'
import { Columns } from './Columns'
import { ContactBlock } from './ContactBlock'
import { MachineRows, Machines } from './Machines'
import { Map } from './Map'
import { Offer } from './Offer'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Services } from './Services'
import { Split } from './Split'
import { Stages } from './Stages'

/** `blockType` in content/pages/*.json → component. The other fields, and the language, are the component's props. */
const BLOCKS = {
  columns: Columns,
  contact: ContactBlock,
  machineRows: MachineRows,
  machines: Machines,
  map: Map,
  offer: Offer,
  placeholder: Placeholder,
  products: Products,
  services: Services,
  split: Split,
  stages: Stages,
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
