import React from 'react'
import type { Block } from '@/types'
import { Facts } from './Facts'
import { Formula } from './Formula'
import { InstallationTypes } from './InstallationTypes'
import { Lists } from './Lists'
import { PhotoText } from './PhotoText'
import { Placeholder } from './Placeholder'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  facts: Facts,
  formula: Formula,
  installationTypes: InstallationTypes,
  lists: Lists,
  photoText: PhotoText,
  placeholder: Placeholder,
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
