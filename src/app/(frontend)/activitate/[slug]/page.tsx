import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { EventCard, when } from '@/muzeu/Blocks'
import { getEvents } from '@/muzeu/content'
import { pageMeta } from '@/muzeu/meta'
import { Past } from '@/muzeu/OpenNow'
import { A, Paragraphs, Picture, keep } from '@/muzeu/ui'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getEvents()).map((e) => ({ slug: e.slug }))
}
const find = async (params: Args['params']) => {
  const { slug } = await params
  return (await getEvents()).find((e) => e.slug === slug)
}

export default async function EventPage({ params }: Args) {
  const e = await find(params)
  if (!e) notFound()
  const others = (await getEvents()).filter((o) => o.id !== e.id).slice(0, 3)
  return (
    <>
      <section className={`wrap hero${e.image ? ' split' : ''}`}>
        <div>
          <p className="kicker">
            <A href="/activitate">Activitate 2026</A> / {e.kind}
          </p>
          <h1>{keep(e.title)}</h1>
          <dl className="event-facts">
            <dt>Când</dt>
            <dd>
              <time dateTime={e.start}>{keep(when(e))}</time>
            </dd>
            {e.place && (
              <>
                <dt>Unde</dt>
                <dd>{e.place}</dd>
              </>
            )}
          </dl>
          {!e.openEnded && <Past until={e.end ?? e.start} />}
        </div>
        {e.image && (
          <figure className={e.image.height > e.image.width ? 'is-tall' : undefined}>
            <Picture image={e.image} eager sizes="(min-width: 900px) 45vw, 100vw" />
          </figure>
        )}
      </section>
      <section className="block">
        <div className="wrap prose">
          <h2 className="sr-only">Despre</h2>
          <Paragraphs body={e.body} />
          <p className="note">
            Sursa: <A href={e.source}>articolul de pe site-ul oficial al muzeului</A>
          </p>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <h2>Mai multe din activitatea muzeului</h2>
          <ul className="cards">
            {others.map((o) => (
              <EventCard key={o.id} e={o} />
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const e = await find(params)
  return e ? pageMeta({ title: e.title, description: e.summary }, `/activitate/${e.slug}`) : {}
}
