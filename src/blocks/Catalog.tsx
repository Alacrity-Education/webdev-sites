import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href?: string; id?: string; text?: string; image: Media; focus?: string }

const Card: React.FC<Item> = (i) => (
  <>
    <Picture focus={i.focus} media={i.image} sizes="(min-width: 60rem) 25rem, (min-width: 40rem) 33vw, 100vw" />
    <h3>{joined(i.title)}</h3>
    {i.text && <p>{joined(i.text)}</p>}
  </>
)

/** Works, each with its photo. A card with `href` is one link. */
export const Catalog: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li id={i.id} key={i.title}>
          {i.href ? (
            <A className="card" href={i.href}>
              <Card {...i} />
            </A>
          ) : (
            <div className="card">
              <Card {...i} />
            </div>
          )}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
