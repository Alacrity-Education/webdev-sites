import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { Crumbs } from '@/bjbraila/blocks'
import { getEvents } from '@/bjbraila/data'
import { formatRange } from '@/bjbraila/dates'
import { EventStatus } from '@/bjbraila/live'
import { A, Paras, Photo } from '@/bjbraila/ui'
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
  const e = await eventFor(slug)
  if (!e) notFound()
  const others = (await getEvents()).filter((o) => o.slug !== slug)
  return (
    <article>
      <div className="page-head">
        <div className="wrap">
          <Crumbs
            here={e.title}
            trail={[{ label: 'Evenimente și activități', href: '/evenimente' }]}
          />
          <h1>{e.title}</h1>
        </div>
      </div>
      <div className={`wrap event${e.image ? '' : ' no-photo'}`}>
        <div>
          <div className="facts-box">
            <dl className="facts">
              <dt>Când</dt>
              <dd>
                {formatRange(e.start, e.end)}
                {e.time && `, ${e.time}`}
              </dd>
              <dt>Unde</dt>
              <dd>{e.place}</dd>
              <dt>Tip</dt>
              <dd>{e.kind}</dd>
            </dl>
            <EventStatus end={e.end} start={e.start} />
          </div>
          <div className="prose">
            <Paras items={e.body} />
          </div>
          {e.days?.map((d) => (
            <section className="programme" key={d.day}>
              <h2>{d.day}</h2>
              <ul>
                {d.items.map((i) => (
                  <li key={i.title + i.time}>
                    <span>{i.time}</span>
                    <strong>{i.title}</strong>
                    <span>{i.place}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="small">
            Sursa: <A href={e.source}>anunțul de pe site-ul bibliotecii</A>
          </p>
        </div>
        {e.image && <Photo eager img={e.image} />}
      </div>
      <nav aria-labelledby="alte-evenimente" className="wrap others">
        <h2 id="alte-evenimente">Alte evenimente</h2>
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <A href={`/evenimente/${o.slug}`}>{o.title}</A>
              <span>{formatRange(o.start, o.end)}</span>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const e = await eventFor(slug)
  if (!e) return {}
  const title = titleFor(e.title)
  const url = `/evenimente/${slug}`
  return {
    title,
    description: e.excerpt,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description: e.excerpt, url }),
  }
}
