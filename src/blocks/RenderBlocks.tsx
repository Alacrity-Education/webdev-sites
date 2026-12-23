import React from 'react'
import type { Block } from '@/types'
import { Band } from './Band'
import { Brands } from './Brands'
import { Catalog } from './Catalog'
import { Facts } from './Facts'
import { Files } from './Files'
import { Models } from './Models'
import { Placeholder } from './Placeholder'
import { Photos } from './Photos'
import { Places } from './Places'
import { Points } from './Points'
import { Prose } from './Prose'
import { Related } from './Related'
import { SearchBand } from './SearchBand'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  band: Band,
  brands: Brands,
  catalog: Catalog,
  facts: Facts,
  files: Files,
  models: Models,
  placeholder: Placeholder,
  photos: Photos,
  places: Places,
  points: Points,
  prose: Prose,
  related: Related,
  search: SearchBand,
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
