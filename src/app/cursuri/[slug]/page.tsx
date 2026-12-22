import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getCourses } from '@/site/data'
import { lei, noBreak, ROMAN, slugify, years } from '@/site/text'
import type { Course } from '@/site/types'
import { A, Actions, Photo, Todo } from '@/site/ui'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

const courseFor = async (slug: string) => (await getCourses()).find((c) => c.slug === slug)

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getCourses()).map(({ slug }) => ({ slug }))
}

const next = (c: Course) =>
  c.next?.kind === 'tehnici'
    ? `${c.next.name}, 2 ani, ${lei(c.next.fee)} pe an. După cursul de bază al școlii sau cu dovada pregătirii în domeniu.`
    : c.next &&
      `Curs de excelență, 2 ani, ${lei(c.next.fee)} pe an. După cursul de bază, cu nota minimă 9,33 la specialitate.`

const start = (c: Course) =>
  c.minGroup
    ? 'Curs de grupă. Începe dacă se strâng 4–6 cursanți, în funcție de curs.'
    : c.solo &&
      `Curs individual. Școala își rezervă dreptul de a nu-l organiza${c.soloNote ? ` la ${c.soloNote}` : ''}.`

export default async function CoursePage({ params }: Args) {
  const c = await courseFor((await params).slug)
  if (!c) notFound()
  const missing = [
    !c.program && 'programa cursului pentru durata din oferta 2026–2027',
    !c.teachers.length && 'expertul care predă',
    !c.hours && 'numărul de ore pe săptămână',
    !c.test && 'ce se cere la testarea de aptitudini',
    'vârsta minimă',
    'ziua și ora cursurilor',
  ].filter(Boolean)
  const rows: [string, React.ReactNode][] = [
    ['Durata', c.yearsNote ? `${years(c.years)}. ${c.yearsNote}` : years(c.years)],
    ['Taxa', `${lei(c.fee)} pe an, plus 50 de lei la înscriere`],
    ['Ore', c.hours],
    ['Predă', c.teachers.join(', ')],
    ['Testare', c.test],
    ['La final', 'Diplomă de absolvire'],
    ['Continuare', next(c)],
    [
      'Un semestru',
      c.assist && (
        <>
          Se poate urma și ca <A href="/asistenta-artistica">asistență artistică</A>, {lei(650)} pe semestru.
        </>
      ),
    ],
    ['Organizare', start(c)],
  ]
  return (
    <>
      <div className="band page-head with-photo">
        <div className="wrap">
          <p className="crumbs">
            <A href="/cursuri">Programă cursuri</A> / <A href={`/cursuri#${slugify(c.dept)}`}>{c.dept}</A>
          </p>
          <h1>{c.name}</h1>
          <p className="lead">{noBreak(c.summary)}</p>
          <Actions links={[{ label: 'Cum te înscrii', href: '/inscriere' }]} />
        </div>
        <Photo eager img={c.image} sizes="(min-width: 60rem) 50vw, 100vw" />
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
          {c.program?.map((y, i) => (
            <div className="year" key={i}>
              <h3>Anul {ROMAN[i]}</h3>
              <p>{noBreak(y.learn)}</p>
              {y.exam && (
                <p>
                  <strong>La examen:</strong> {noBreak(y.exam)}
                </p>
              )}
            </div>
          ))}
          <Todo text={`${missing.join(', ')}.`} />
          <ul className="sources">
            {c.syllabi.map((s) => (
              <li key={s.href}>
                <A href={s.href}>Programa completă: {noBreak(s.label)}</A>
              </li>
            ))}
            <li>
              <A href={c.source}>Regulamentul de înscriere 2026–2027</A>
            </li>
          </ul>
        </section>
      </div>
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const c = await courseFor((await params).slug)
  if (!c) return {}
  const title = titleFor(c.name)
  const description = `${c.name}, curs de ${years(c.years)} la Școala Populară de Arte „Tudor Jarda” Cluj-Napoca, ${lei(c.fee)} pe an. ${c.summary}`
  const url = `/cursuri/${c.slug}`
  return { title, description, alternates: { canonical: url }, openGraph: mergeOpenGraph({ title, description, url }) }
}
