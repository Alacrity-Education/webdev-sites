import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { EventRow } from '@/muzeu/Blocks'
import { getEvents } from '@/muzeu/content'
import { formatRange } from '@/muzeu/dates'
import { EventDate } from '@/muzeu/EventDate'
import { pageMeta } from '@/muzeu/meta'
import { A, Paragraphs, Picture, keep } from '@/muzeu/ui'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getEvents()).map((e) => ({ slug: e.slug }))

const find = async (params: Args['params']) => {
  const { slug } = await params
  return (await getEvents()).find((e) => e.slug === slug)
}

export default async function EventPage({ params }: Args) {
  const e = await find(params)
  if (!e) notFound()
  const others = (await getEvents()).filter((o) => o.id !== e.id).slice(0, 3)
  return (
    <main id="continut">
      <section className={`hero${e.image ? ' has-image' : ''}`}>
        <div className="wrap">
          <div>
            <p className="crumb">
              <A href="/evenimente">Evenimente</A> / {e.kind}
            </p>
            <h1>{keep(e.title)}</h1>
            <p className="lead">
              <EventDate start={e.start} end={e.end} />
              <br />
              {keep(e.place)}
            </p>
          </div>
          {e.image && (
            <figure className="is-whole">
              <Picture image={e.image} eager />
            </figure>
          )}
        </div>
      </section>
      <section className="block">
        <div className="wrap prose">
          <Paragraphs body={e.body} />
          <p className="source">
            Sursa: <A href={e.source}>anunțul de pe site-ul oficial</A>
          </p>
        </div>
      </section>
      <section className="block tone-tint">
        <div className="wrap">
          <h2 className="block-heading">Alte evenimente</h2>
          <ul className="event-rows">
            {others.map((o) => (
              <EventRow key={o.id} e={o} />
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const e = await find(params)
  if (!e) return {}
  return pageMeta(
    { title: e.title, description: `${formatRange(e.start, e.end)}, ${e.place}. ${e.summary}` },
    `/evenimente/${e.slug}`,
    e.image,
  )
}
