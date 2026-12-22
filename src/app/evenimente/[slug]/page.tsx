import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getEvents } from '@/components/site/content'
import { EventStatus } from '@/components/site/EventList'
import { A, Button, Missing, nb, Photo, when } from '@/components/site/ui'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getEvents()).map(({ slug }) => ({ slug }))

const find = async ({ params }: Args) => {
  const { slug } = await params
  return (await getEvents()).find((e) => e.slug === slug)
}

export default async function EventPage(args: Args) {
  const e = await find(args)
  if (!e) notFound()
  const { start, end, time, tickets } = e
  const facts: [string, string | undefined][] = [
    ['Când', when(e)],
    ['Unde', e.place],
    ['Intrare', e.price],
    ...(e.programme ?? []),
  ]
  return (
    <article className="section">
      <div className="wrap event">
        <div className="prose">
          <p className="meta">{e.kind}</p>
          <h1>{nb(e.title)}</h1>
          <p className="lead">{nb(e.summary)}</p>
          <EventStatus event={{ start, end, time, tickets }} built={new Date().toISOString().slice(0, 10)} />
          <dl className="rows">
            {facts.map(
              ([k, v]) =>
                v && (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{nb(v)}</dd>
                  </div>
                ),
            )}
          </dl>
          {e.body.map((p) => (
            <p key={p}>{nb(p)}</p>
          ))}
          <Missing text={e.missing} />
          <p>
            <A href={e.source}>Anunțul oficial</A>
          </p>
          <p className="more">
            <Button link={{ label: 'Toate evenimentele', href: '/evenimente' }} line />
          </p>
        </div>
        {e.image && (
          <div className="event__poster">
            <Photo image={e.image} sizes="(max-width: 900px) 100vw, 460px" eager />
          </div>
        )}
      </div>
    </article>
  )
}

export async function generateMetadata(args: Args): Promise<Metadata> {
  const e = await find(args)
  return generateMeta({
    doc: { meta: { title: e?.title, description: e && `${e.summary} ${when(e)}.` } } as never,
    path: `/evenimente/${e?.slug ?? ''}`,
  })
}
