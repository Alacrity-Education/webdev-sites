import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getEvents } from '@/muzeu/content'
import { pageMeta } from '@/muzeu/meta'
import { A, Card, Paragraphs, Picture } from '@/muzeu/ui'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export async function generateStaticParams() {
  return (await getEvents()).filter((e) => e.body).map((e) => ({ slug: e.slug }))
}

const find = async (params: Args['params']) => {
  const { slug } = await params
  return (await getEvents()).find((e) => e.slug === slug && e.body)
}

export default async function EventPage({ params }: Args) {
  const e = await find(params)
  if (!e) notFound()
  const others = (await getEvents()).filter((o) => o.body && o.image && o.id !== e.id).slice(0, 3)
  return (
    <main id="continut">
      <article>
        <section className={`wrap hero hero-event${e.image ? ' has-image' : ''}`}>
          <div>
            <p className="crumb">
              <A href="/evenimente">Evenimente</A>
            </p>
            <p className="kicker">{e.kind}</p>
            <h1>{e.title}</h1>
            <dl className="event-facts">
              <dt>Când</dt>
              <dd>
                <time dateTime={e.start}>{e.when}</time>
              </dd>
              {e.place && (
                <>
                  <dt>Unde</dt>
                  <dd>{e.place}</dd>
                </>
              )}
            </dl>
            {(e.end ?? e.start) < new Date().toISOString().slice(0, 10) && (
              <p className="past">Eveniment încheiat</p>
            )}
          </div>
          {e.image && (
            <figure>
              <Picture image={e.image} eager sizes="(min-width: 960px) 35vw, 100vw" />
            </figure>
          )}
        </section>
        <section className="block">
          <div className="wrap">
            <div className={`prose-grid${e.aside ? '' : ' is-single'}`}>
              <div className="prose">
                <h2 className="sr-only">Despre eveniment</h2>
                <Paragraphs body={e.body!} />
                <p className="checked">
                  Sursa: <a href={e.source}>anunțul de pe site-ul oficial al muzeului</a>.
                </p>
              </div>
              {e.aside && (
                <div className="prose-side">
                  <div className="box">
                    <Paragraphs body={e.aside} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </article>
      <section className="block">
        <div className="wrap">
          <h2 className="block-heading">Alte evenimente</h2>
          <ul className="cards">
            {others.map((o) => (
              <Card
                key={o.id}
                title={o.title}
                href={`/evenimente/${o.slug}`}
                label={<time dateTime={o.start}>{o.when}</time>}
                text={o.summary}
                image={o.image}
              />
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
    {
      title: e.title,
      description: `${e.kind}, ${e.when[0]!.toLowerCase()}${e.when.slice(1)}. ${e.summary}`,
    },
    `/evenimente/${e.slug}`,
    e.image,
  )
}
