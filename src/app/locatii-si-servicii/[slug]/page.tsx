import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { Crumbs, Links, Todo, Week, sectionHref } from '@/bjbraila/blocks'
import { getSections } from '@/bjbraila/data'
import { OpenNow } from '@/bjbraila/live'
import { A, Items, Paras, Photo, Tel } from '@/bjbraila/ui'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

const sectionFor = async (slug: string) => (await getSections()).find((s) => s.slug === slug)

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getSections()).map(({ slug }) => ({ slug }))
}

export default async function SectionPage({ params }: Args) {
  const { slug } = await params
  const s = await sectionFor(slug)
  if (!s) notFound()
  const others = (await getSections()).filter((o) => o.slug !== slug)
  return (
    <article>
      <div className="page-head">
        <div className="wrap">
          <Crumbs
            here={s.short ?? s.name}
            trail={[{ label: 'Locații și servicii', href: '/locatii-si-servicii' }]}
          />
          <h1>{s.name}</h1>
          <p className="lead">{s.summary}</p>
        </div>
        <div className={`wrap section-top${s.image ? '' : ' no-photo'}`}>
          {s.image && <Photo eager img={s.image} sizes="(min-width: 60rem) 48rem, 100vw" />}
          <div className="facts-box">
            <dl className="facts">
              {s.branches ? (
                s.branches.map((b) => (
                  <React.Fragment key={b.name}>
                    <dt>{b.name}</dt>
                    <dd>
                      {b.address}
                      <br />
                      <Tel number={b.phone} />
                    </dd>
                  </React.Fragment>
                ))
              ) : (
                <>
                  <dt>Unde</dt>
                  <dd>
                    {s.place.address}, {s.where}
                  </dd>
                  <dt>Telefon</dt>
                  <dd>
                    <Tel number={s.place.phones[0]!.number} />
                  </dd>
                </>
              )}
              {s.email && (
                <>
                  <dt>E-mail</dt>
                  <dd>
                    <a href={`mailto:${s.email}`}>{s.email}</a>
                  </dd>
                </>
              )}
              <dt>Program</dt>
              <dd>
                <Week place={s.place} />
              </dd>
            </dl>
            <OpenNow week={s.place.week} />
          </div>
        </div>
      </div>

      <div className="wrap section-body">
        <div className="prose">
          <Paras items={s.body} />
          {s.todo && <Todo text={s.todo} />}
          <Links links={s.links} />
        </div>
        <div>
          {s.free && (
            <section className="prose">
              <h2>Servicii gratuite</h2>
              <Items items={s.free} />
            </section>
          )}
          {s.paid && (
            <section className="prose">
              <h2>Servicii contra cost</h2>
              <Items items={s.paid} />
              <p>
                <A href="/servicii-si-tarife">Vezi tarifele pentru 2026</A>
              </p>
            </section>
          )}
        </div>
      </div>

      {s.features?.map((f) => (
        <section className={`wrap split${f.image ? '' : ' no-photo'}`} key={f.title}>
          {f.image && <Photo img={f.image} />}
          <div className="prose">
            <h2>{f.title}</h2>
            <Paras items={f.text} />
            <Items items={f.list} />
          </div>
        </section>
      ))}

      <nav aria-labelledby="alte-sectii" className="wrap others">
        <h2 id="alte-sectii">Alte secții</h2>
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <A href={sectionHref(o)}>{o.name}</A>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const s = await sectionFor(slug)
  if (!s) return {}
  const title = titleFor(s.name)
  const url = `/locatii-si-servicii/${slug}`
  return {
    title,
    description: s.summary,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description: s.summary, url }),
  }
}
