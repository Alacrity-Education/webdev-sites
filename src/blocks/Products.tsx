import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; links?: Action[] }

/** The product groups: the firm's small photo beside the text. `note` fills the last cell. */
export const Products: React.FC<SectionProps & { items: Item[]; note?: { title: string; text: string } }> = ({ items, note, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="products">
        {items.map((i) => (
          <li className="product" key={i.href}>
            <span className="product-photo">
              <Picture media={i.image} />
            </span>
            <div>
              <H>
                <A className="product-link" href={i.href}>
                  {i.title}
                </A>
              </H>
              <p>{joined(i.text)}</p>
              {i.links && (
                <ul className="product-links">
                  {i.links.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
        {note && (
          <li className="product product-note">
            <div>
              <H>{note.title}</H>
              <p>
                <Md>{note.text}</Md>
              </p>
            </div>
          </li>
        )}
      </ul>
    </Section>
  )
}
