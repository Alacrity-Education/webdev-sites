import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal, getPages } from '@/data/site'
import type { Action, Contact, Media, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; image: Media; focus?: string; /** Takes four places. */ large?: boolean }

/** Romanian puts "de" after numbers that end in 00 or 20 to 99. */
const photosLabel = (n = 0) => `${n}${n % 100 === 0 || n % 100 > 19 ? ' de' : ''} fotografii`

/** Product types, each with a photo and the number of photos on its page. `ask`: a last tile with the phone number. */
export async function Products({ items, ask, actions, ...section }: SectionProps & { items: Item[]; ask?: string; actions?: Action[] }) {
  const [pages, c] = await Promise.all([getPages(), getGlobal<Contact>('contact')])
  const count = (href: string) =>
    pages.find((p) => `/${p.slug}` === href)?.layout.reduce((n, b) => n + (b.blockType === 'photos' ? (b.photos as Photo[]).length : 0), 0)
  return (
    <Section {...section}>
      <ul className="tiles">
        {items.map((i) => (
          <li className={i.large ? 'large' : undefined} key={i.href}>
            <A className="tile" href={i.href}>
              <Picture focus={i.focus} media={i.image} />
              <h3>{joined(i.title)}</h3>
              <span className="count">{photosLabel(count(i.href))}</span>
            </A>
          </li>
        ))}
        {ask && (
          <li className="ask">
            <p>{joined(ask)}</p>
            <p>
              <a href={c.phone.href}>{c.phone.label}</a>
            </p>
          </li>
        )}
      </ul>
      <Buttons actions={actions} quiet />
    </Section>
  )
}
