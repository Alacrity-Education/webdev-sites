import React from 'react'
import { A, joined } from '@/components/Md'
import { Draw } from '@/components/Draw'
import { getGlobal } from '@/data/site'
import type { Contact, Drawing } from '@/types'
import { Section, type SectionProps } from './Section'

type Tile = { title: string; href: string; text: string; drawing?: Drawing }

/** Links to the product and service pages. `call` adds a last tile with the phone numbers. */
export async function Tiles({ items, call, ...section }: SectionProps & { items: Tile[]; call?: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <ul className={items[0]!.drawing ? 'tiles tiles-drawn' : 'tiles'}>
        {items.map((t) => (
          <li key={t.href}>
            {t.drawing && <Draw drawing={t.drawing} />}
            <h3>
              <A href={t.href}>{t.title}</A>
            </h3>
            <p>{joined(t.text)}</p>
          </li>
        ))}
        {call && (
          <li className="tile-call">
            <h3>{call}</h3>
            <p>
              <a href={c.phoneHref}>{c.phone}</a>
              <a href={c.mobileHref}>{c.mobile}</a>
            </p>
          </li>
        )}
      </ul>
    </Section>
  )
}
