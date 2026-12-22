import React from 'react'
import { A, Buttons, External, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; place?: string; image: Media; /** Show all of the picture: for products on white. */ whole?: boolean; links?: Action[] }

/** Cards with a photo: product groups and works. `links` lists the parts of the page the card leads to. */
export const Catalog: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <A bare className={i.whole ? 'card whole' : 'card'} href={i.href}>
            <Picture media={i.image} />
            <h3>
              {joined(i.title)}
              {!i.href.startsWith('/') && <External />}
            </h3>
          </A>
          {i.place && <p className="place">{i.place}</p>}
          <p>{joined(i.text)}</p>
          {i.links && (
            <ul className="card-links">
              {i.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} quiet />
  </Section>
)
