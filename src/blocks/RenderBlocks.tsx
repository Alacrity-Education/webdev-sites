import React from 'react'
import type { Block } from '@/types'
import { Ask } from './Ask'
import { Catalog } from './Catalog'
import { Categories } from './Categories'
import { Contact } from './Contact'
import { Finishes } from './Finishes'
import { Gallery } from './Gallery'
import { Placeholder, Services, Split, Steps, Text } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  ask: Ask,
  catalog: Catalog,
  categories: Categories,
  contact: Contact,
  finishes: Finishes,
  gallery: Gallery,
  placeholder: Placeholder as AnyBlock,
  services: Services as AnyBlock,
  split: Split as AnyBlock,
  steps: Steps as AnyBlock,
  text: Text as AnyBlock,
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
