import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { EventCard } from '@/muzeu/Blocks'
import { getEvents } from '@/muzeu/content'
import { formatRange } from '@/muzeu/dates'
import { EventDate } from '@/muzeu/EventDate'
import { pageMeta } from '@/muzeu/meta'
import { A, Actions, Paragraphs, Picture } from '@/muzeu/ui'

type Args = { params: Promise<{ slug: string }> }

const withPage = async () => (await getEvents()).filter((e) => e.body)
export const dynamicParams = false
export const generateStaticParams = async () => (await withPage()).map((e) => ({ slug: e.slug }))

const find = async (params: Args['params']) => {
  const { slug } = await params
  return (await withPage()).find((e) => e.slug === slug)
}

export default async function EventPage({ params }: Args) {
  const e = await find(params)
  if (!e) notFound()
  const others = (await withPage()).filter((o) => o.id !== e.id).slice(0, 3)
  return (
    <main id="continut">
      <section className={`hero${e.image ? ' has-image' : ''}`}>
        <div className="wrap">
          <div>
            <p className="crumb">
              <A href="/evenimente">Evenimente</A> / {e.kind}
            </p>
            <h1>{e.title}</h1>
            <p className="lead">
              <EventDate start={e.start} end={e.end} />
              <br />
              {e.place}
            </p>
          </div>
          {e.image && (
            <figure className="is-whole">
              <Picture image={e.image} eager sizes="(min-width: 960px) 34rem, 100vw" />
            </figure>
          )}
        </div>
      </section>
      <section className="block">
        <div className="wrap prose">
          <Paragraphs body={e.body!} />
          <Actions links={e.links} />
          <p className="source">
            Mai multe: <a href={e.source}>anunțul, pe site-ul oficial</a>
          </p>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <h2 className="block-heading">Alte evenimente</h2>
          <ul className="cards">
            {others.map((o) => (
              <EventCard key={o.id} e={o} />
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
