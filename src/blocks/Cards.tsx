import Link from 'next/link'
import React from 'react'
import { Photo } from '@/components/Photo'
import { getModels, getPhoto } from '@/data/site'
import { Drawing } from '@/drawings'
import { BANDS, t } from '@/strings'
import type { PhotoRef } from '@/types'
import { Section, type SectionProps, Source } from './Section'

type Card = { title: string; text?: string; href: string; drawing: string; photo?: PhotoRef; count?: string[]; band?: number }

/** Links with a drawing. `count` and `band` add how many models the lists hold, so the figures cannot drift apart. */
export const Cards = async ({ items, source, ...section }: SectionProps & { items: Card[]; source?: string }) => {
  const { models } = t(section.lang)
  const cards = await Promise.all(
    items.map(async ({ photo, ...rest }) => {
      const c = { ...rest, shown: await getPhoto(photo, section.lang) }
      if (c.band !== undefined) {
        const { min, max } = BANDS[c.band]!
        const houses = await getModels('houses')
        return { ...c, note: models(houses.filter((h) => h.area && h.area >= min && h.area <= max).length) }
      }
      if (!c.count) return { ...c, note: c.text }
      const lists = await Promise.all(c.count.map(getModels))
      return { ...c, note: models(lists.reduce((n, l) => n + l.length, 0)) }
    }),
  )
  return (
    <Section {...section}>
      <ul className={cards.length === 4 ? 'cards cards-4' : 'cards'}>
        {cards.map((c) => (
          <li className="card" key={c.title}>
            {c.shown ? (
              <Photo photo={c.shown}>
                <Drawing name={c.drawing} />
              </Photo>
            ) : (
              <Drawing name={c.drawing} />
            )}
            <h3>
              <Link href={c.href}>{c.title}</Link>
            </h3>
            {c.note && <p>{c.note}</p>}
          </li>
        ))}
      </ul>
      <Source lang={section.lang}>{source}</Source>
    </Section>
  )
}
