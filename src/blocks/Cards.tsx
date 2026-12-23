import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Card = { title: string; text: string; id?: string; image?: Media; link?: Action }

/** The one card style of the site: a white sheet with a title, a sentence, and sometimes a picture and a link.
 *  The pictures are small on the official site, so they are never shown larger than that. */
export const Cards: React.FC<SectionProps & { items: Card[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => {
  // Without a heading above them, the cards follow the page title directly.
  const Heading = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="cards">
        {items.map((i) => (
          <li id={i.id} key={i.title}>
            {i.image && <Picture media={i.image} />}
            <div>
              <Heading>{joined(i.title)}</Heading>
              <p>
                <Md>{i.text}</Md>
              </p>
              {i.link && <A href={i.link.href}>{i.link.label}</A>}
            </div>
          </li>
        ))}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </Section>
  )
}
