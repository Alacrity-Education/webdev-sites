import React from 'react'
import type { Block } from '@/types'
import { Contact, Courses, Cycle, Registers, Services } from './Aeroq'
import { Bullets, Docs, Facts, Photo, Placeholder, Prose, Steps, Table } from './Text'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  bullets: Bullets,
  contact: Contact,
  courses: Courses,
  cycle: Cycle,
  docs: Docs,
  facts: Facts,
  photo: Photo,
  placeholder: Placeholder,
  prose: Prose,
  registers: Registers,
  services: Services,
  steps: Steps,
  table: Table,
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
