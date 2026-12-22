import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getMuseum, getSections } from '@/muzeu/content'
import { pageMeta } from '@/muzeu/meta'
import { A, Paragraphs, SectionPhoto, keep } from '@/muzeu/ui'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getSections()).map((s) => ({ slug: s.slug }))

const find = async (params: Args['params']) => {
  const { slug } = await params
  return (await getSections()).find((s) => s.slug === slug)
}

export default async function SectionPage({ params }: Args) {
  const s = await find(params)
  if (!s) notFound()
  const [all, m] = await Promise.all([getSections(), getMuseum()])
  return (
    <main id="continut">
      <section className="hero has-image">
        <div className="wrap">
          <div>
            <p className="crumb">
              <A href="/sectii">Secții</A>
            </p>
            <h1>{keep(s.name)}</h1>
            <p className="lead">{keep(s.lead)}</p>
          </div>
          <figure>
            <SectionPhoto image={s.image} eager sizes="(min-width: 960px) 38rem, 100vw" />
            {s.caption && <figcaption>{keep(s.caption)}</figcaption>}
          </figure>
        </div>
      </section>
      <section className="block">
        <div className="wrap section-grid">
          <div className="prose">
            <Paragraphs body={s.body} />
            <p className="source">
              Sursa: <A href={s.source}>pagina secției</A> și{' '}
              <A href={`${m.official}/index.php/acasa/istoria-muzeului`}>istoria muzeului</A>, pe site-ul oficial.
              {s.sourceNote && ` ${s.sourceNote}`}
            </p>
          </div>
          <div>
            <h2>De văzut</h2>
            <dl className="highlights">
              {s.highlights.map((h) => (
                <div key={h.title}>
                  <dt>{keep(h.title)}</dt>
                  <dd>{keep(h.text)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="block tone-tint">
        <div className="wrap">
          <h2 className="block-heading">Celelalte secții</h2>
          <ul className="links">
            {all
              .filter((o) => o.id !== s.id)
              .map((o) => (
                <li key={o.slug}>
                  <A href={`/sectii/${o.slug}`}>{keep(o.name)}</A>
                </li>
              ))}
            <li>
              <A href="/program-si-tarife">Program și tarife</A>
            </li>
          </ul>
        </div>
      </section>
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const s = await find(params)
  if (!s) return {}
  return pageMeta({ title: s.name, description: s.lead }, `/sectii/${s.slug}`, s.image)
}
