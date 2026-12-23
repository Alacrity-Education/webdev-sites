import React from 'react'
import type { Block } from '@/types'
import { Calendar } from './Calendar'
import { Crops } from './Crops'
import { Facts } from './Facts'
import { Film } from './Film'
import { Gallery } from './Gallery'
import { Logos } from './Logos'
import { Notice } from './Notice'
import { Placeholder } from './Placeholder'
import { Potatoes } from './Potatoes'
import { Prose } from './Prose'
import { Split } from './Split'
import { Then } from './Then'
import { Uses } from './Uses'
import { Varieties } from './Varieties'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  calendar: Calendar,
  crops: Crops,
  facts: Facts,
  film: Film,
  gallery: Gallery,
  logos: Logos,
  notice: Notice,
  placeholder: Placeholder,
  potatoes: Potatoes,
  prose: Prose,
  split: Split,
  then: Then,
  uses: Uses,
  varieties: Varieties,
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
