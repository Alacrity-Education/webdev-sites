import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { ContactBand } from '@/blocks/ContactBand'
import { Bays, Storeys } from '@/blocks/Drawings'
import { Bullets } from '@/blocks/Simple'
import { Gallery } from '@/components/Gallery'
import { A, Paragraphs } from '@/components/Md'
import { getProjects } from '@/data/site'
import { metadataFor, SITE_NAME } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getProjects()).map(({ slug }) => ({ slug }))

export default async function ProjectPage({ params }: Args) {
  const { slug } = await params
  const all = await getProjects()
  const i = all.findIndex((p) => p.slug === slug)
  const p = all[i]
  if (!p) notFound()
  const next = all[(i + 1) % all.length]!
  return (
    <>
      <div className="page-head wrap">
        <h1>{p.title}</h1>
        <p className="lead">{p.lead}</p>
      </div>
      <div className="wrap">
        <dl className="key-facts">
          {p.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <section className="wrap part part-photos">
        <h2>{p.photosTitle ?? (p.photos.length > 1 ? 'Fotografii' : 'Fotografie')}</h2>
        <Gallery photos={p.photos} />
      </section>
      {p.sections.map((s) => (
        <section className="wrap part" key={s.title}>
          <h2>{s.title}</h2>
          <div className="stack">
            <Paragraphs text={s.body} />
            {s.list && <Bullets items={s.list} />}
            {s.drawing === 'bays' && <Bays />}
            {s.drawing === 'storeys' && <Storeys />}
          </div>
        </section>
      ))}
      <nav aria-label="Alte proiecte" className="wrap project-nav">
        <A href="/proiecte">Toate proiectele</A>
        <span>
          Proiectul următor: <A href={`/proiecte/${next.slug}`}>{next.title}</A>
        </span>
      </nav>
      <ContactBand />
    </>
  )
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const { slug } = await params
  const p = (await getProjects()).find((x) => x.slug === slug)
  if (!p) return {}
  const name = p.title.includes(p.place) ? p.title : `${p.title}, ${p.place}`
  return metadataFor(`/proiecte/${slug}`, `${name} | ${SITE_NAME}`, p.desc)
}
