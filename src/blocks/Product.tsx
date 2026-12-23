import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Gallery } from '@/components/Gallery'
import { joined, Md, Paragraphs } from '@/components/Md'
import type { Media } from '@/types'
import { EMAIL } from '@/utilities/siteMetadata'
import { Section, type SectionProps } from './Section'

type Item = {
  title: string
  id?: string
  text?: string[]
  facts?: Fact[]
  /** Under the technical data: how binding it is. */
  note?: string
  photos: Media[]
}

/** An e-mail with the product's name in the subject. */
const Offer: React.FC<{ title: string }> = ({ title }) => (
  <p className="offer">
    <a className="btn btn-line" href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Cerere de ofertă: ${title}`)}`}>
      Cere ofertă pe e-mail<span className="sr">: {title}</span>
    </a>
  </p>
)

const Info: React.FC<Item> = ({ title, text, facts, note }) => (
  <>
    <h2>{joined(title)}</h2>
    <Paragraphs text={text} />
    {facts && <FactList items={facts} />}
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Offer title={title} />
  </>
)

/** One product: description and technical data beside its photos. */
export const Product: React.FC<Item & { tone?: 'pale' }> = ({ tone, ...item }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={item.id}>
    <div className="wrap product">
      <div className="product-info">
        <Info {...item} />
      </div>
      <Gallery photos={item.photos} />
    </div>
  </section>
)

/** Several small products, two on a row, each with one photo. */
export const Products: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="products">
      {items.map((i) => (
        <article className="product-info" id={i.id} key={i.id ?? i.title}>
          <Gallery photos={i.photos} />
          <Info {...i} />
        </article>
      ))}
    </div>
  </Section>
)
