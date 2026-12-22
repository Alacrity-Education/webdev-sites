import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getEvents } from '@/components/casa/content'
import { EventPicture } from '@/components/casa/EventList'
import { A, Button, Missing, nb, Photo, when } from '@/components/casa/ui'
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
  const facts: [string, string | null | undefined][] = [
    ['Când', when(e)],
    ['Unde', e.place],
    ['Bilete', e.price],
  ]
  return (
    <article className="section">
      <div className="wrap event">
        <div className={e.image ? 'event__picture' : 'event__picture event__picture--tile'}>
          <EventPicture event={e} sizes="(max-width: 900px) 100vw, 460px" eager />
        </div>
        <div className="prose">
          <p className="card__meta">{e.kind}</p>
          <h1>{nb(e.title)}</h1>
          <p className="lead">{nb(e.summary)}</p>
          <dl className="rows">
            {facts.map(
              ([k, v]) =>
                v && (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ),
            )}
          </dl>
          {e.programme && (
            <>
              <h2>Program</h2>
              <dl className="rows">
                {e.programme.map(([day, acts]) => (
                  <div key={day}>
                    <dt>{day}</dt>
                    <dd>
                      {acts.split('; ').map((a) => (
                        <span key={a}>{a}</span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {e.body.map((p) => (
            <p key={p}>{nb(p)}</p>
          ))}
          <Missing text={e.missing} />
          <p>
            {e.sources.map((s) => (
              <span key={s.href} className="source">
                <A href={s.href}>{s.label}</A>
              </span>
            ))}
          </p>
          <p className="more">
            <Button link={{ label: 'Toate evenimentele', href: '/evenimente' }} line />
          </p>
        </div>
      </div>
      {e.gallery && (
        <div className="wrap gallery event__gallery">
          {e.gallery.map((g) => (
            <Photo key={g.id} image={g} />
          ))}
        </div>
      )}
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
