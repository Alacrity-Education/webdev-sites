import React from 'react'
import type { Block } from '@/types'
import { Details, Services, Split, Steps } from './Lists'
import { Offer } from './Offer'
import { People, Portrait, Quotes } from './People'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  details: Details,
  offer: Offer,
  people: People,
  portrait: Portrait,
  quotes: Quotes,
  services: Services,
  split: Split,
  steps: Steps,
  text: Section,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
