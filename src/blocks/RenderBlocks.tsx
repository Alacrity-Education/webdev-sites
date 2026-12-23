import React from 'react'
import type { Block } from '@/types'
import { Areas } from './Areas'
import { Call } from './Call'
import { Chart } from './Chart'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Notice } from './Notice'
import { Placeholder } from './Placeholder'
import { Project } from './Project'
import { Prose } from './Prose'
import { Split } from './Split'
import { Videos } from './Videos'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  areas: Areas,
  call: Call,
  chart: Chart,
  facts: Facts,
  gallery: Gallery,
  notice: Notice,
  placeholder: Placeholder,
  project: Project,
  prose: Prose,
  split: Split,
  videos: Videos,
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
