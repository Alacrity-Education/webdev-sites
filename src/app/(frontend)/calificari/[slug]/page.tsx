import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { Closing } from '@/blocks/School/Contact'
import { PageHead } from '@/blocks/School/PageHead'
import { YearList } from '@/blocks/School/Qualifications'
import { SmartLink } from '@/blocks/School/shared'
import { PageTransition } from '@/components/PageTransition'
import { getQualifications } from '@/data/school'
import { generateMeta } from '@/utilities/generateMeta'
import { noBreak } from '@/utilities/noBreak'
import { PHONE, PHONE_HREF } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getQualifications()).map(({ slug }) => ({ slug }))
}

const find = async (slug: string) => {
  const all = await getQualifications()
  const q = all.find((x) => x.slug === slug)
  if (!q) notFound()
  return { q, others: all.filter((x) => x.slug !== slug) }
}

export default async function QualificationPage({ params }: Args) {
  const { slug } = await params
  const { q, others } = await find(slug)
  return (
    <PageTransition key={slug}>
      <article className="page">
        <PageHead
          title={q.name}
          lead={q.summary}
          image={q.image}
          crumbs={<Link href="/calificari">Calificările profesionale</Link>}
        >
          <dl className="facts">
            <div>
              <dt>Durata</dt>
              <dd>{noBreak('3 ani, cursuri de zi')}</dd>
            </div>
            <div>
              <dt>Nivel de calificare</dt>
              <dd>5</dd>
            </div>
            <div>
              <dt>Admitere</dt>
              <dd>pe bază de dosar</dd>
            </div>
          </dl>
        </PageHead>

        <div className="section is-sky">
          <div className="wrap q-body">
            <section>
              <h2>Ce face asistentul</h2>
              <p>Printre sarcinile pe care le enumeră școala:</p>
              <ul className="ticks">
                {q.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Unde poți lucra</h2>
              <p>Posibilitățile de angajare indicate de școală:</p>
              <ul className="ticks">
                {q.jobs.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="section">
          <div className="wrap q-body">
            <section>
              <h2>Cei trei ani</h2>
              <YearList years={q.years} />
              <p className="meta after-rows">{noBreak('Din regulamentul intern 2025–2026.')}</p>
            </section>
            <section>
              <h2>Acreditare și înscriere</h2>
              <p>
                Specializarea este în lista celor{' '}
                <Link href="/scoala-postliceala#acreditare">
                  acreditate, din regulamentul intern al școlii
                </Link>
                .
              </p>
              <p>
                {noBreak(
                  'Este și în anunțul de înscriere pentru 2026–2027, din 9 iulie 2026. Sună la secretariat ca să afli dacă mai sunt locuri: ',
                )}
                <a href={PHONE_HREF}>{noBreak(PHONE)}</a>.
              </p>
              <div className="actions">
                <Link href="/inscriere" className="button">
                  Acte și taxe
                </Link>
              </div>
            </section>
          </div>
          <p className="wrap meta source">
            Sursa informațiilor:{' '}
            <SmartLink label={noBreak('pagina calificărilor de pe site-ul oficial')} href={q.source} />
          </p>
        </div>

        <nav className="section is-sky" aria-labelledby="alte">
          <div className="wrap">
            <h2 id="alte">Celelalte calificări</h2>
            <ul className="others">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/calificari/${o.slug}`}>{o.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <Closing
          title="Vrei să te înscrii?"
          text={noBreak(`Sună la secretariat, la ${PHONE}, sau vino pe Str. Cișmelei nr. 16, Constanța.`)}
          links={[
            { label: 'Cum te înscrii', href: '/inscriere' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
      </article>
    </PageTransition>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const { q } = await find(slug)
  return generateMeta({
    doc: {
      meta: {
        title: q.name,
        description: `${q.name} la Școala Postliceală Hipocrate din Constanța: ce face asistentul, unde poate lucra, durata de 3 ani și înscrierea.`,
      },
    },
    path: `/calificari/${slug}`,
  })
}
