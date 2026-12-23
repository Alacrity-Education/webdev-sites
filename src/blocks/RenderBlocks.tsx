import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Facts } from './Facts'
import { Names } from './Names'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Services } from './Services'
import { Systems } from './Systems'
import { WorksIndex } from './WorksIndex'
import { WorksList } from './WorksList'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  facts: Facts,
  names: Names,
  placeholder: Placeholder,
  prose: Prose,
  services: Services,
  systems: Systems,
  works: WorksList,
  worksIndex: WorksIndex,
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
