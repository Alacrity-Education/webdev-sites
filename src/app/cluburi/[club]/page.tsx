import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { Antet } from '@/site/blocuri'
import { cluburi, orarPentru } from '@/site/date'
import { OrarProfesor } from '@/site/Orare'
import { Leg, Lipsa, TELEFON, tipo } from '@/site/Text'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ club: string }> }

export const dynamicParams = false
export const generateStaticParams = () => cluburi.map((c) => ({ club: c.slug }))

export default async function PaginaClub({ params }: Args) {
  const { club } = await params
  const k = cluburi.find((x) => x.slug === club)
  if (!k) notFound()
  return (
    <>
      <Antet titlu={`Clubul Copiilor ${k.nume}`} text={`Structură a Palatului Copiilor Craiova, cu ${k.cercuri.length} cercuri în oferta 2026–2027.`} inapoi={{ label: 'Cluburile Copiilor', url: '/cluburi' }} />
      <section className="sectiune">
        <div className="container cerc">
          <div className="proza">
            <h2>Cercurile clubului</h2>
            <ul className="legaturi">{k.cercuri.map((c) => <li key={c.slug}><a href={`#${c.slug}`}>{tipo(c.nume)}</a></li>)}</ul>
            <Lipsa>adresa și telefonul clubului. Până atunci, sună la Palat: {TELEFON}.</Lipsa>
          </div>
          <dl className="fapte">
            <div><dt>Spații</dt><dd>{tipo(k.spatii)}</dd></div>
            <div><dt>Cât costă</dt><dd>Cercurile sunt gratuite</dd></div>
            <div><dt>Înscriere</dt><dd><Leg url={k.formular}>{`Formularul online pentru ${k.nume}`}</Leg><br /><a href="/inscriere">Ce acte trebuie</a></dd></div>
          </dl>
        </div>
      </section>
      {k.cercuri.map((c, i) => {
        const orare = orarPentru(k.slug, c.slug)
        return (
          <section key={c.slug} id={c.slug} className={i % 2 ? 'sectiune' : 'sectiune pal'}>
            <div className="container cerc-club">
              <div className="proza">
                <h2>{tipo(c.nume)}</h2>
                {c.varsta && <p><strong>De la {c.varsta} ani</strong></p>}
                {c.notaVarsta && <p>{tipo(c.notaVarsta)}</p>}
                {c.text ? <p>{tipo(c.text)}</p> : <Lipsa>{c.varsta ? 'descrierea cercului.' : 'descrierea cercului și vârsta minimă.'}</Lipsa>}
                {c.text && !c.varsta && <Lipsa>vârsta minimă.</Lipsa>}
              </div>
              {orare.length ? (
                orare.map((o) => <OrarProfesor key={o.prof} o={o} />)
              ) : (
                <Lipsa>{tipo('orarul. Cercul apare în oferta 2026–2027, dar nu și în orarul din 15 octombrie 2026.')}</Lipsa>
              )}
            </div>
          </section>
        )
      })}
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { club } = await params
  const k = cluburi.find((x) => x.slug === club)
  if (!k) return {}
  const title = titleFor(`Clubul Copiilor ${k.nume}`)
  const description = `Cercurile Clubului Copiilor ${k.nume}, structură a Palatului Copiilor Craiova: ${k.cercuri.map((c) => c.nume.toLowerCase()).join(', ')}.`
  return { title, description, alternates: { canonical: `/cluburi/${club}` }, openGraph: mergeOpenGraph({ title, description, url: `/cluburi/${club}` }) }
}
