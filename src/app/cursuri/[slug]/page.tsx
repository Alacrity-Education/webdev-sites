import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getCourses } from '@/site/data'
import { ageRange, noBreak, years } from '@/site/text'
import { A, Actions, Bullets, Easel, Photo, Todo } from '@/site/ui'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

const FEES = {
  vizuale: '1.440 lei pe an în 2025–2026',
  muzicale: '1.280 lei pe an în 2025–2026',
}

const courseFor = async (slug: string) => (await getCourses()).find((c) => c.slug === slug)

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getCourses()).map(({ slug }) => ({ slug }))
}

export default async function CoursePage({ params }: Args) {
  const c = await courseFor((await params).slug)
  if (!c) notFound()
  const missing = [
    !c.suspended && 'ziua și ora ședințelor',
    c.minAge === undefined && 'vârsta minimă',
    !c.suspended && 'taxa pentru 2026–2027',
  ].filter(Boolean)
  const rows: [string, React.ReactNode][] = [
    ['Vârsta', ageRange(c.minAge, c.maxAge)],
    ['Durata', years(c.years)],
    ['Nivel', c.level],
    ['Program', c.format ? `${c.session}, ${c.format}` : c.session],
    ['Unde', c.place],
    ['Profesor', c.teacher],
    ['Taxă', c.fee && <A href="/taxe">{noBreak(FEES[c.fee])}</A>],
  ]
  return (
    <>
      <div className="page-head with-photo">
        <div className="wrap">
          <div>
            <p className="crumbs">
              <A href="/cursuri">Cursuri</A> / {c.group}
            </p>
            <h1>{c.name}</h1>
            {c.suspended && <p className="suspended">Curs suspendat</p>}
            <p className="lead">{noBreak(c.summary)}</p>
            {!c.suspended && (
              <Actions
                links={[
                  { label: 'Înscrieri 2026–2027', href: '/inscrieri' },
                  { label: 'Contact', href: '/contact' },
                ]}
              />
            )}
          </div>
          {c.image ? (
            <Photo eager img={c.image} sizes="(min-width: 60rem) 50vw, 100vw" />
          ) : (
            <div className="no-photo">
              <Easel canvas="#fff" />
              <p>De completat: o fotografie de la acest curs</p>
            </div>
          )}
        </div>
      </div>
      <div className="wrap course-body">
        <section>
          <h2>Pe scurt</h2>
          <dl className="details">
            {rows.map(
              ([k, v]) =>
                v && (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{typeof v === 'string' ? noBreak(v) : v}</dd>
                  </div>
                ),
            )}
          </dl>
        </section>
        <section>
          <h2>Ce se învață</h2>
          <Bullets items={c.content} />
          {missing.length > 0 && <Todo text={`${missing.join(', ')}.`} />}
          <p className="small">
            <A href={c.source}>Pagina cursului pe {noBreak('site-ul')} oficial</A>
          </p>
        </section>
      </div>
      {c.image2 && (
        <figure className="wrap wide-photo">
          <Photo img={c.image2} sizes="(min-width: 80rem) 78rem, 100vw" />
        </figure>
      )}
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const c = await courseFor((await params).slug)
  if (!c) return {}
  const title = titleFor(c.suspended ? `${c.name} (suspendat)` : `Curs de ${c.name.toLowerCase()}`)
  const description = `${c.name} la Școala Populară de Arte Tulcea: ${c.level}, ${years(c.years)}. ${c.summary}`
  const url = `/cursuri/${c.slug}`
  return { title, description, alternates: { canonical: url }, openGraph: mergeOpenGraph({ title, description, url }) }
}
