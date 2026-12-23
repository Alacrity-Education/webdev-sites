import React from 'react'
import type { Block } from '@/types'
import { Checklist, Choices, Notice } from './Documents'
import { Gallery } from './Gallery'
import { Office, Plan } from './Office'
import { Placeholder } from './Placeholder'
import { Offer, Service, Services } from './Services'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  checklist: Checklist,
  choices: Choices,
  gallery: Gallery,
  notice: Notice,
  offer: Offer,
  office: Office,
  placeholder: Placeholder,
  plan: Plan,
  service: Service,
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
