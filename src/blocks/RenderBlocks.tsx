import React from 'react'
import type { Block } from '@/types'
import { Call } from './Call'
import { Certificate } from './Certificate'
import { Facts } from './Facts'
import { Motto } from './Motto'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Service } from './Service'
import { Services } from './Services'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  call: Call,
  certificate: Certificate,
  facts: Facts,
  motto: Motto,
  placeholder: Placeholder,
  prose: Prose,
  service: Service,
  services: Services,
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
