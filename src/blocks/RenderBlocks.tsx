import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { Places, Quote } from './Contact'
import { Documents, Facts, Lists, Methods, Services, Steps } from './Lists'
import { Matrix } from './Matrix'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  documents: Documents,
  facts: Facts,
  lists: Lists,
  matrix: Matrix,
  methods: Methods,
  places: Places,
  quote: Quote,
  services: Services,
  steps: Steps,
  text: Section,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
