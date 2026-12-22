import React from 'react'
import type { Block } from '@/types'
import { Hero } from './Hero'
import { Facts, Gap, GuestList, Office, UnitContact, Units } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  facts: Facts,
  gap: Gap,
  guests: GuestList,
  hero: Hero as AnyBlock,
  office: Office,
  unit: UnitContact,
  units: Units,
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
