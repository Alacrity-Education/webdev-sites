import React from 'react'
import type { Block } from '@/types'
import { Album } from './Album'
import { Colours } from './Colours'
import { Facts } from './Facts'
import { Faq } from './Faq'
import { Places } from './Places'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Source } from './Source'
import { Split } from './Split'
import { Systems } from './Systems'
import { WindowTypes } from './WindowTypes'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  colours: Colours,
  facts: Facts,
  faq: Faq,
  places: Places,
  placeholder: Placeholder,
  prose: Prose,
  source: Source,
  split: Split,
  systems: Systems,
  windowTypes: WindowTypes,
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
