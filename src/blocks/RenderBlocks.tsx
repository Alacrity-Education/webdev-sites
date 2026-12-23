import React from 'react'
import type { Block, Lang } from '@/types'
import { Certificates } from './Certificates'
import { Clients } from './Clients'
import { ContactStrip } from './ContactStrip'
import { Domains } from './Domains'
import { Facts } from './Facts'
import { PhotoText } from './PhotoText'
import { Placeholder } from './Placeholder'
import { Prose } from './Prose'
import { Rows } from './Rows'
import { Scheme } from './Scheme'
import { Works } from './Works'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  certificates: Certificates,
  clients: Clients,
  contactStrip: ContactStrip,
  domains: Domains,
  facts: Facts,
  photoText: PhotoText,
  placeholder: Placeholder,
  prose: Prose,
  rows: Rows,
  scheme: Scheme,
  works: Works,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
