import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getSections } from '@/site/data'
import { feeText, noBreak } from '@/site/text'
import { A, Actions, Bullets, Photo, Todo } from '@/site/ui'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

const LIST = {
  sediu: { href: '/sectii-la-sediu', label: 'Secții la sediu' },
  judet: { href: '/sectii-externe', label: 'Secții externe' },
}
const sectionFor = async (slug: string) => (await getSections()).find((s) => s.slug === slug)

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getSections()).map(({ slug }) => ({ slug }))
}

export default async function SectionPage({ params }: Args) {
  const s = await sectionFor((await params).slug)
  if (!s) notFound()
  const list = LIST[s.where]
  const rows: [string, React.ReactNode][] = [
    ['Unde', noBreak(s.place)],
    ['Durata studiilor', noBreak(`${s.years} ani`)],
    ['Ore pe săptămână', noBreak(s.hours)],
    ['Cum se lucrează', s.format && noBreak(s.format)],
    [
      'Taxa 2026–2027',
      s.fee === undefined ? (
        'de completat'
      ) : (
        <A href="/taxe">{noBreak(s.fee ? `${feeText(s.fee)} pe an școlar` : 'fără taxă de frecvență')}</A>
      ),
    ],
    ['Cursanți în plan', noBreak(`${s.pupils}, în anul școlar 2026–2027`)],
  ]
  const missing = ['ziua și ora cursurilor', s.fee === undefined && 'taxa secției', s.todo].filter(Boolean)
  return (
    <>
      <div className={s.image ? 'wrap page-head with-photo' : 'wrap page-head'}>
        <div>
          <p className="crumbs">
            <A href={list.href}>{list.label}</A>
          </p>
          <h1>{noBreak(s.name)}</h1>
          <p className="lead">{noBreak(s.summary)}</p>
          <Actions
            links={[
              { label: 'Admitere', href: '/admitere' },
              { label: 'Contact', href: '/contact' },
            ]}
          />
        </div>
        {s.image && <Photo eager img={s.image} sizes="(min-width: 60rem) 50vw, 100vw" />}
      </div>
      <div className="wrap two-col">
        <section>
          <h2>Pe scurt</h2>
          <dl className="details">
            {rows.map(
              ([k, v]) =>
                v && (
                  <div key={k}>
                    <dt>{noBreak(k)}</dt>
                    <dd>{v}</dd>
                  </div>
                ),
            )}
          </dl>
          {s.placeNote && <p className="small">{noBreak(s.placeNote)}</p>}
          <Todo text={`${missing.join(', ')}.`} />
        </section>
        <div>
          {s.content && (
            <section>
              <h2>Despre secție</h2>
              <Bullets items={s.content} />
            </section>
          )}
          <section id="coordonare">
            <h2>{s.where === 'judet' ? 'Coordonator' : s.teachers.length > 1 ? 'Profesori coordonatori' : 'Profesor coordonator'}</h2>
            {s.teachers.length === 0 && <Todo text="numele coordonatorului." />}
            <ul className="people">
              {s.teachers.map((t) => (
                <li key={t.name}>
                  <h3>
                    {t.name}
                    {t.role && <span>, {t.role}</span>}
                  </h3>
                  {t.about ? <p>{noBreak(t.about)}</p> : <p className="soft">De completat: prezentarea.</p>}
                  {t.source && (
                    <p>
                      <A href={t.source}>Prezentarea de pe {noBreak('site-ul')} oficial</A>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      {s.gallery && (
        <section className="wrap">
          <h2 className="gallery-title">Lucrări publicate de secție</h2>
          <ul className="works">
            {s.gallery.map((img) => (
              <li key={img.id}>
                <Photo img={img} sizes="(min-width: 48rem) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="wrap back">
        <A href={list.href}>Toate secțiile {s.where === 'sediu' ? 'de la sediu' : 'externe'}</A>
        {s.source && <A href={s.source}>{noBreak(s.sourceLabel ?? 'Secția pe site-ul oficial')}</A>}
      </p>
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const s = await sectionFor((await params).slug)
  if (!s) return {}
  const title = titleFor(s.name)
  const description = `${s.name}, secție a Școlii Populare de Arte „George Enescu” Botoșani. ${s.summary}`
  const url = `/sectii/${s.slug}`
  return { title, description, alternates: { canonical: url }, openGraph: mergeOpenGraph({ title, description, url }) }
}
