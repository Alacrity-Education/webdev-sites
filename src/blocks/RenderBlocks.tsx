import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { Certificates } from './Certificates'
import { ContactFacts, ContactStrip } from './Contact'
import { ProductsBlock } from './Products'
import { Columns, Placeholder, Text } from './Simple'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  certificates: Certificates,
  columns: Columns,
  contactFacts: ContactFacts,
  contactStrip: ContactStrip,
  placeholder: Placeholder,
  products: ProductsBlock,
  text: Text,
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
