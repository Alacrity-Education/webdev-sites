import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { Antet } from '@/site/blocuri'
import { cercuri, cluburi, domenii, orarPentru } from '@/site/date'
import { OrarProfesor } from '@/site/Orare'
import { Actiuni, Lipsa, TELEFON, tipo } from '@/site/Text'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ cerc: string }> }

export const dynamicParams = false
export const generateStaticParams = () => cercuri.map((c) => ({ cerc: c.slug }))

/** Circles that need a family doctor's certificate ("cercurile de mișcare"). */
const MISCARE = 'sport'

export default async function PaginaCerc({ params }: Args) {
  const { cerc } = await params
  const c = cercuri.find((x) => x.slug === cerc)
  if (!c) notFound()
  const domeniu = domenii.find((d) => d.id === c.domeniu)!
  const orare = orarPentru('craiova', c.slug)
  const performanta = orare.some((o) => o.grupe.some((g) => g.nivel === 'p'))
  const laCluburi = cluburi.filter((k) => k.cercuri.some((x) => x.slug === c.slug))
  const vecine = cercuri.filter((x) => x.domeniu === c.domeniu && x.slug !== c.slug)
  return (
    <>
      <Antet titlu={c.nume} inapoi={{ label: domeniu.scurt, url: `/cercuri#${domeniu.id}` }} />
      <section className="sectiune">
        <div className="container cerc">
          <div className="proza">
            {c.text.map((t) => <p key={t}>{tipo(t)}</p>)}
          </div>
          <dl className="fapte">
            <div><dt>Vârsta minimă</dt><dd>{c.varsta} ani{c.notaVarsta && <small>{tipo(c.notaVarsta)}</small>}</dd></div>
            <div><dt>Cât costă</dt><dd>Cercurile sunt gratuite</dd></div>
            <div><dt>Cât durează</dt><dd>Două ore pe săptămână, cu pauzele incluse{performanta && <small>Grupele de performanță pot avea patru ore, în două zile.</small>}</dd></div>
            <div><dt>La înscriere</dt><dd>{tipo(c.domeniu === MISCARE ? 'Cererea, certificatul de naștere și adeverința de la medicul de familie (pentru cercurile de mișcare)' : 'Cererea și certificatul de naștere')}</dd></div>
          </dl>
          <Actiuni actiuni={[{ label: 'Cum înscriu copilul', url: '/inscriere' }]} />
        </div>
      </section>
      <section className="sectiune pal" id="orar">
        <div className="container">
          <h2>Orar 2026–2027</h2>
          {orare.length ? (
            <>
              <p className="intro">{tipo(`Orarul din 15 octombrie 2026, la Craiova. Dacă nu ești sigur ce grupă se potrivește, sună la ${TELEFON}.`)}</p>
              <div className="orare">{orare.map((o) => <OrarProfesor key={o.prof} o={o} />)}</div>
            </>
          ) : (
            <Lipsa>{tipo(`cercul apare în oferta 2026–2027, dar nu și în orarul din 15 octombrie 2026. Întreabă la ${TELEFON}.`)}</Lipsa>
          )}
        </div>
      </section>
      <section className="sectiune">
        <div className="container vecine">
          {laCluburi.length > 0 && (
            <div>
              <h2>Același cerc la cluburi</h2>
              <ul className="legaturi">{laCluburi.map((k) => <li key={k.slug}><Link href={`/cluburi/${k.slug}#${c.slug}`}>{k.nume}</Link></li>)}</ul>
            </div>
          )}
          <div>
            <h2>Alte cercuri din domeniu</h2>
            <ul className="legaturi">{vecine.map((v) => <li key={v.slug}><Link href={`/cercuri/${v.slug}`}>{tipo(v.nume)}</Link></li>)}</ul>
          </div>
        </div>
      </section>
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { cerc } = await params
  const c = cercuri.find((x) => x.slug === cerc)
  if (!c) return {}
  const title = titleFor(c.nume)
  const description = `${c.nume} la Palatul Copiilor Craiova: vârsta minimă ${c.varsta} ani, ce se face la cerc și orarul 2026–2027.`
  return { title, description, alternates: { canonical: `/cercuri/${cerc}` }, openGraph: mergeOpenGraph({ title, description, url: `/cercuri/${cerc}` }) }
}
