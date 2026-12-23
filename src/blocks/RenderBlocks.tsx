import React from 'react'
import type { Block } from '@/types'
import { Album, Article, Contact, MaterialList, MaterialsShort, Terms, TermsShort, Works } from './Lab'
import { Section } from './Section'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  album: Album,
  article: Article,
  contact: Contact,
  materialList: MaterialList,
  materialsShort: MaterialsShort,
  terms: Terms,
  termsShort: TermsShort,
  text: Section,
  works: Works,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
