import Link from 'next/link'
import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getEvents } from '@/data/site'
import type { Action, EventDoc } from '@/types'
import { longDate } from '@/utilities/dates'
import { Section, type SectionProps } from './Section'

const count = (n: number) => (n === 1 ? 'o fotografie' : `${n} fotografii`)

const Card: React.FC<{ e: EventDoc; heading: 'h2' | 'h3' }> = ({ e, heading: H }) => (
  <li>
    {e.cover && (
      <Link className="cover" href={`/noutati/${e.slug}`} tabIndex={-1}>
        <Picture media={e.cover} />
      </Link>
    )}
    <p className="date">
      <time dateTime={e.date}>{longDate(e.date)}</time>
    </p>
    <H className="name">
      <Link href={`/noutati/${e.slug}`}>{joined(e.title)}</Link>
    </H>
    <p className="muted">{[e.photos.length ? count(e.photos.length) : '', e.video ? 'film' : ''].filter(Boolean).join(', ')}</p>
  </li>
)

/** Events the company took part in, newest first; `years` groups the full list by year. */
export async function Events({ limit, years, actions, ...section }: SectionProps & { limit?: number; years?: boolean; actions?: Action[] }) {
  const all = await getEvents()
  if (!years)
    return (
      <Section {...section}>
        <ul className="events">
          {all.slice(0, limit).map((e) => (
            <Card e={e} heading="h3" key={e.id} />
          ))}
        </ul>
        <Buttons actions={actions} />
      </Section>
    )
  return (
    <section className="band">
      <div className="wrap stack">
        {[...new Set(all.map((e) => e.date.slice(0, 4)))].map((y) => (
          <div className="group" key={y}>
            <h2>{y}</h2>
            <ul className="events">
              {all
                .filter((e) => e.date.startsWith(y))
                .map((e) => (
                  <Card e={e} heading="h3" key={e.id} />
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export const Film: React.FC<{ url: string }> = ({ url }) => (
  <p className="actions">
    <A className="btn btn-line" href={url}>
      Filmul de la eveniment, pe YouTube
    </A>
  </p>
)
