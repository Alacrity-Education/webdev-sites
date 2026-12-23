import React from 'react'
import type { Block } from '@/types'
import { ContactData } from './ContactData'
import { Gallery } from './Gallery'
import { Intro } from './Intro'
import { Mosaic } from './Mosaic'
import { Offer } from './Offer'
import { ServiceRows } from './ServiceRows'
import { Services } from './Services'
import { Source } from './Source'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  contactData: ContactData,
  gallery: Gallery,
  intro: Intro,
  mosaic: Mosaic,
  offer: Offer,
  serviceRows: ServiceRows,
  services: Services,
  source: Source,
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
