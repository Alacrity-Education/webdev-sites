import React from 'react'
import type { Block, Lang } from '@/types'
import { BrandRange, Brands } from './Brands'
import { CatalogSearch } from './CatalogSearch'
import { ContactBand } from './ContactBand'
import { Facts } from './Facts'
import { People } from './People'
import { PhotoText } from './PhotoText'
import { Placeholder } from './Placeholder'
import { Points } from './Points'
import { Prose } from './Prose'
import { Steps } from './Steps'
import { Works } from './Works'

/** `blockType` in content/pages → component. The other fields are the component's props. */
const BLOCKS = {
  brandRange: BrandRange,
  brands: Brands,
  catalogSearch: CatalogSearch,
  contactBand: ContactBand,
  facts: Facts,
  people: People,
  photoText: PhotoText,
  placeholder: Placeholder,
  points: Points,
  prose: Prose,
  steps: Steps,
  works: Works,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} lang={lang} {...props} />
    })}
  </>
)
