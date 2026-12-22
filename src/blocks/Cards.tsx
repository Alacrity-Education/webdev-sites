import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'
import { type Rows, SpecTable } from './Table'

export type Card = { title: string; href?: string; image: Media; size?: string; price?: string; text?: string }
/** `more` is the full list, folded: summary, then the rows of a table. */
type Props = SectionProps & { items: Card[]; shape?: 'tall' | 'whole'; note?: string; more?: { summary: string } & Rows }

/** Products or groups of products, always the same card: picture, name, size, published price. */
export const Cards: React.FC<Props> = ({ items, shape, note, more, ...section }) => (
  <Section {...section}>
    <ul className={`cards${shape ? ` cards-${shape}` : ''}`}>
      {items.map((i) => (
        <li key={i.title}>
          <Picture media={i.image} />
          <h3>{i.href ? <A href={i.href}>{joined(i.title)}</A> : joined(i.title)}</h3>
          {i.size && <p>{joined(i.size)}</p>}
          {i.price && <p className="price">{joined(i.price)}</p>}
          {i.text && (
            <p>
              <Md>{i.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    {more && (
      <details className="more">
        <summary>{more.summary}</summary>
        <SpecTable {...more} />
      </details>
    )}
  </Section>
)
