import React from 'react'
import { getGlobal } from '@/data/site'
import type { Lang } from '@/i18n'
import type { Block, Media } from '@/types'
import { Cards, Clients, Columns, Documents, Facts, News, Offer, Placeholder, Prose, Split } from './Basic'
import { Gallery } from './Gallery'
import { Section, type SectionProps } from './Section'
import { Brands, Finder, Models, Scale } from './Vans'

const Photos: React.FC<SectionProps & { photos: Media[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <Gallery lang={section.lang} photos={photos} />
  </Section>
)

/** How the insulation is made: the same text on every make's page and on the overview. */
const Build: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const b = (await getGlobal<Record<Lang, React.ComponentProps<typeof Split>>>('build'))[lang]
  return <Split {...b} lang={lang} />
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const blocks: Record<string, React.FC<any>> = {
  prose: Prose,
  columns: Columns,
  split: Split,
  cards: Cards,
  facts: Facts,
  documents: Documents,
  clients: Clients,
  news: News,
  offer: Offer,
  placeholder: Placeholder,
  gallery: Photos,
  scale: Scale,
  brands: Brands,
  finder: Finder,
  models: Models,
  build: Build,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks: list, lang }) => (
  <>
    {list.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} lang={lang} {...props} />
    })}
  </>
)
