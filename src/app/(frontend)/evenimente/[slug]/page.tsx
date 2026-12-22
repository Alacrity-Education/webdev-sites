import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { EventCard, when } from '@/mav/Blocks'
import { getEvents } from '@/mav/content'
import { Past } from '@/mav/Live'
import { pageMeta } from '@/mav/meta'
import { A, Actions, Missing, Paragraphs, Picture, keep } from '@/mav/ui'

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
  const others = (await getEvents()).filter((o) => o.id !== e.id).slice(0, 4)
  const tall = e.image && e.image.height > e.image.width
  return (
    <>
      <section className={`wrap hero event${tall ? ' has-poster' : ''}`}>
        <div>
          <p className="kicker">
            <A href="/evenimente">Evenimente 2026</A> / {e.kind}
          </p>
          <h1>{keep(e.title)}</h1>
          <dl className="event-facts">
            <dt>Când</dt>
            <dd>
              <time dateTime={e.start}>{keep(when(e))}</time>
              {e.time && `, ${e.time}`}
            </dd>
            <dt>Unde</dt>
            <dd>{keep(e.place)}</dd>
            {e.curator && (
              <>
                <dt>{e.curator.includes(',') ? 'Curatori' : 'Curator'}</dt>
                <dd>{keep(e.curator)}</dd>
              </>
            )}
          </dl>
          {e.openEnded ? (
            <div className="after-facts">
              <Missing body="data de închidere a expoziției nu era publicată la 22 decembrie 2026." />
            </div>
          ) : (
            <Past until={e.end ?? e.start} />
          )}
          <div className="prose">
            <h2 className="sr-only">Prezentare</h2>
            <Paragraphs body={e.body} />
          </div>
          <Actions links={e.links} />
          <p className="note after-facts">
            Text prescurtat după <A href={e.source}>{keep('pagina evenimentului pe site-ul oficial')}</A>
          </p>
        </div>
        {e.image && (
          <figure>
            <Picture image={e.image} eager whole />
          </figure>
        )}
      </section>
      <section className="block">
        <div className="wrap">
          <h2>Alte evenimente din 2026</h2>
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
  return e ? pageMeta({ title: e.title, description: e.summary }, `/evenimente/${e.slug}`) : {}
}
