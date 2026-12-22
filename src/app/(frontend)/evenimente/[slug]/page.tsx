import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { EventRows, When } from '@/site/Blocks'
import { getEvents } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { Past } from '@/site/OpenNow'
import { A, Actions, Paragraphs, Picture, keep } from '@/site/ui'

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
            <A href="/evenimente">Evenimente culturale</A>
          </p>
          <h1>{keep(e.title)}</h1>
          <dl className="event-facts">
            <dt>Ce</dt>
            <dd>{e.kind}</dd>
            <dt>Când</dt>
            <dd>
              <When e={e} />
            </dd>
            {e.place && (
              <>
                <dt>Unde</dt>
                <dd>{keep(e.place)}</dd>
              </>
            )}
          </dl>
          {!e.openEnded && <Past until={e.end ?? e.start} />}
        </div>
        {e.image && (
          <figure className={e.image.height > e.image.width ? 'is-tall' : undefined}>
            <Picture image={e.image} eager />
          </figure>
        )}
      </section>
      <section className="block">
        <div className="wrap prose">
          <h2 className="sr-only">Despre</h2>
          <Paragraphs body={e.body} />
          <Actions links={e.links} />
          <p className="note">
            Sursa: <A href={e.source}>articolul de pe site-ul oficial al muzeului</A>
          </p>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <h2>Alte evenimente</h2>
          <EventRows events={others} />
        </div>
      </section>
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const e = await find(params)
  return e ? pageMeta({ title: e.title, description: e.summary }, `/evenimente/${e.slug}`) : {}
}
