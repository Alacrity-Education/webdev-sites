import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { Card, mapsLink, SectionBody, Tel, WeekHours } from '@/site/Bits'
import { getLocation, getLocations } from '@/site/data'
import { Go } from '@/site/Go'
import { Photo } from '@/site/Photo'
import { Tiles } from '@/site/Tiles'
import { TodayStatus } from '@/site/Today'
import { Todo } from '@/site/Todo'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getLocations()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const l = await getLocation((await params).slug)
  if (!l) return {}
  return generateMeta({
    doc: { meta: { title: l.name, description: l.lead, image: l.image } } as never,
    path: `/muzee/${l.slug}`,
  })
}

export default async function MuseumPage({ params }: Args) {
  const { slug } = await params
  const l = await getLocation(slug)
  if (!l) notFound()
  const others = (await getLocations()).filter((o) => o.slug !== l.slug)

  return (
    <article>
      <header className="museum-head">
        <div>
          <h1>{l.name}</h1>
          <p className="lead">{l.lead}</p>
        </div>
        <Photo media={l.image} priority caption />
      </header>

      <div className="wrap block museum-body">
        <aside className="visit" aria-label="Date de vizitare">
          <h2>Vizitare</h2>
          <dl>
            <div>
              <dt>Program</dt>
              <dd>
                {l.week && (
                  <>
                    <WeekHours week={l.week} />
                    <TodayStatus week={l.week} />
                  </>
                )}
                {l.hoursTodo && <Todo text={l.hoursTodo} />}
              </dd>
            </div>
            <div>
              <dt>Adresă</dt>
              <dd>
                {l.address}
                <br />
                <Go href={mapsLink(l.mapsQuery)} label="Vezi pe hartă" />
              </dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                {l.phone && <p><Tel phone={l.phone} /></p>}
                {l.email && <p><a href={`mailto:${l.email}`}>{l.email}</a></p>}
                {l.facebook && <p><Go href={l.facebook} label="Facebook" /></p>}
                {l.phoneTodo && <Todo text={l.phoneTodo} />}
                {l.website && <p><Go {...l.website} /></p>}
              </dd>
            </div>
            <div>
              <dt>{l.prices?.title ?? 'Tarife'}</dt>
              <dd>
                {l.prices ? (
                  <ul className="week">
                    <li><span>adulți</span> <strong>{l.prices.adult}</strong></li>
                    <li><span>preșcolari, elevi, studenți</span> <strong>{l.prices.pupil}</strong></li>
                    <li><span>pensionari</span> <strong>{l.prices.senior}</strong></li>
                  </ul>
                ) : (
                  <Todo text={l.pricesTodo ?? 'tarifele'} />
                )}
                {l.prices?.note && <p className="note">{l.prices.note}</p>}
                <Go href="/program-si-tarife#tarife" label="Toate tarifele și gratuitățile" />
              </dd>
            </div>
          </dl>
        </aside>

        <div className="col">
          {l.sections.map((s) => (
            <section key={s.title} id={s.id}>
              <SectionBody {...s} />
              {s.image && <Photo media={s.image} caption sizes="(min-width: 60rem) 46rem, 100vw" />}
            </section>
          ))}
          {l.todo && <Todo text={l.todo} />}
        </div>
      </div>

      {l.gallery && (
        <section className="wrap block">
          <h2>{l.gallery.title}</h2>
          {l.gallery.text && <p className="lead">{l.gallery.text}</p>}
          <Tiles images={l.gallery.images} />
        </section>
      )}

      <section className="wrap block">
        <h2>Celelalte muzee</h2>
        <ul className="cards cards-3">
          {others.map((o) => (
            <Card key={o.slug} href={`/muzee/${o.slug}`} title={o.name} image={o.image} />
          ))}
        </ul>
      </section>
    </article>
  )
}
