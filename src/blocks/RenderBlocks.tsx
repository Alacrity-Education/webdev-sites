import React from 'react'
import type { Block } from '@/types'
import { Ask } from './Ask'
import { Location } from './Location'
import { Placeholder } from './Placeholder'
import { Products } from './Products'
import { Prose } from './Prose'
import { Routes } from './Routes'
import { Services } from './Services'
import { WallBlock } from './WallBlock'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  ask: Ask,
  location: Location,
  placeholder: Placeholder,
  products: Products,
  prose: Prose,
  routes: Routes,
  services: Services,
  wall: WallBlock,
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
