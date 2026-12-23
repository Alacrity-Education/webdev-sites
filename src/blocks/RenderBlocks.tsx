import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { Cards, Checks, Contact, Courses, Links, List, Photos, Quote, Split, Workshop } from './Blocks'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  cards: Cards,
  checks: Checks,
  contact: Contact,
  courses: Courses,
  links: Links,
  list: List,
  photos: Photos,
  quote: Quote,
  split: Split,
  text: Section,
  workshop: Workshop,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} lang={lang} {...props} />
    })}
  </>
)
