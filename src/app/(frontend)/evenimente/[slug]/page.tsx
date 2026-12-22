import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getEvents } from '@/site/content'
import { PageHero } from '@/site/Hero'
import { EventDate, EventState } from '@/site/Live'
import { pageMeta } from '@/site/meta'
import { A, Paragraphs, tidy } from '@/site/ui'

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
  return (
    <main id="continut">
      <PageHero hero={{ crumb: { label: 'Evenimente', href: '/evenimente' }, title: e.title, lead: e.summary, image: e.image }}>
        <dl className="pairs event-facts">
          <div>
            <dt>{e.kind}</dt>
            <dd>
              <EventState start={e.start} end={e.end} current={e.current} />
            </dd>
          </div>
          <div>
            <dt>{e.current ? 'Vernisaj' : 'Când'}</dt>
            <dd>
              <EventDate start={e.start} end={e.end} />
              {e.time && `, ${tidy(e.time)}`}
            </dd>
          </div>
          {e.current && (
            <div>
              <dt>Închidere</dt>
              <dd>data nu este publicată</dd>
            </div>
          )}
          <div>
            <dt>Unde</dt>
            <dd>{tidy(e.place ?? '')}</dd>
          </div>
        </dl>
      </PageHero>
      <section className="block">
        <div className="wrap split">
          <header>
            <h2>Despre eveniment</h2>
          </header>
          <div className="content prose">
            <Paragraphs body={e.body!} />
            <p className="small">
              Sursa: <A href={e.source}>anunțul de pe site-ul oficial</A>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const e = await find(params)
  return e ? pageMeta({ title: e.title, description: `${e.kind}. ${e.summary}` }, `/evenimente/${e.slug}`) : {}
}
