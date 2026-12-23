import React from 'react'
import type { Block } from '@/types'
import { Certificates } from './Certificates'
import { Columns } from './Columns'
import { Depths } from './Depths'
import { Enquiry } from './Enquiry'
import { Facts } from './Facts'
import { News } from './News'
import { Photos } from './Photos'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Rigs } from './Rigs'
import { Split } from './Split'
import { Stages } from './Stages'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  certificates: Certificates,
  columns: Columns,
  depths: Depths,
  enquiry: Enquiry,
  facts: Facts,
  news: News,
  photos: Photos,
  placeholder: Placeholder,
  prose: Prose,
  rigs: Rigs,
  split: Split,
  stages: Stages,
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
