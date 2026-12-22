import React from 'react'
import type { Block } from '@/types'
import { Ask } from './Ask'
import { ColourRow, Palette } from './Colours'
import { Contact } from './Contact'
import { Gallery } from './Gallery'
import { Products } from './Products'
import { Projects } from './Projects'
import { Facts, Placeholder, Related, Split } from './Simple'
import { Specs } from './Specs'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  ask: Ask,
  colours: ColourRow,
  contact: Contact,
  facts: Facts as AnyBlock,
  gallery: Gallery,
  palette: Palette,
  placeholder: Placeholder as AnyBlock,
  products: Products as AnyBlock,
  projects: Projects,
  related: Related as AnyBlock,
  specs: Specs,
  split: Split as AnyBlock,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
