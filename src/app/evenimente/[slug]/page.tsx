import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getEvents } from '@/bjcs/data'
import { formatRange } from '@/bjcs/dates'
import { EventStatus } from '@/bjcs/live'
import { A, Paras, Photo } from '@/bjcs/ui'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

const eventFor = async (slug: string) => (await getEvents()).find((e) => e.slug === slug)

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getEvents()).map(({ slug }) => ({ slug }))
}

export default async function EventPage({ params }: Args) {
  const { slug } = await params
  const event = await eventFor(slug)
  if (!event) notFound()
  const others = (await getEvents()).filter((e) => e.slug !== slug).slice(0, 4)
  return (
    <article className="wrap event-page">
      <nav aria-label="Fir de navigare" className="crumbs">
        <A href="/">Acasă</A> <span aria-hidden="true">/</span> <A href="/evenimente">Evenimente</A>
      </nav>
      <div className={event.image ? 'event-grid' : ''}>
        <div>
          <p className="event-kind">
            {event.kind} <EventStatus end={event.end} start={event.start} />
          </p>
          <h1>{event.title}</h1>
          <dl className="facts">
            <dt>Când</dt>
            <dd>
              {event.when ?? formatRange(event.start, event.end)}
              {event.time && `, ${event.time}`}
            </dd>
            {event.place && (
              <>
                <dt>Unde</dt>
                <dd>{event.place}</dd>
              </>
            )}
          </dl>
          <div className="prose">
            <Paras items={event.body} />
            {event.list && (
              <ul>
                {event.list.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            <p className="small">
              Sursa: <A href={event.source}>anunțul de pe site-ul bibliotecii</A>
            </p>
          </div>
        </div>
        {event.image && (
          <div className="poster">
            <Photo eager img={event.image} />
          </div>
        )}
      </div>
      <section className="more-events">
        <h2>Alte evenimente</h2>
        <ul>
          {others.map((e) => (
            <li key={e.slug}>
              <A href={`/evenimente/${e.slug}`}>{e.title}</A>
              <span>{e.when ?? formatRange(e.start, e.end)}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const event = await eventFor(slug)
  if (!event) return {}
  const title = titleFor(event.title)
  const url = `/evenimente/${slug}`
  return {
    title,
    description: event.excerpt,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description: event.excerpt, url }),
  }
}
