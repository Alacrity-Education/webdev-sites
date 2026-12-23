import React from 'react'
import type { Block } from '@/types'
import { ContactBand } from './ContactBand'
import { Facts } from './Facts'
import { Gallery } from './Gallery'
import { Lists } from './Lists'
import { Names } from './Names'
import { PhotoText } from './PhotoText'
import { Placeholder } from './Placeholder'
import { Services } from './Services'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contactBand: ContactBand,
  facts: Facts,
  gallery: Gallery,
  lists: Lists,
  names: Names,
  photoText: PhotoText,
  placeholder: Placeholder,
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
