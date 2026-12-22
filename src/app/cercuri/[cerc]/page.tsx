import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { cercuri, culoareDomeniu, domenii, locuri, numeLoc, type Cerc } from '@/palat/date'
import { Disc } from '@/palat/Disc'
import { Lipsa } from '@/palat/Text'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ cerc: string }> }

export const generateStaticParams = () => cercuri.map((c) => ({ cerc: c.slug }))

const dupaSlug = async (params: Args['params']) => {
  const { cerc: slug } = await params
  return cercuri.find((c) => c.slug === slug)
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const c = await dupaSlug(params)
  if (!c) return {}
  const loc = numeLoc(c.loc)
  return generateMeta({
    path: `/cercuri/${c.slug}`,
    doc: {
      meta: {
        title: `${c.nume}, ${loc}`,
        description: `${c.rezumat ?? `${c.nume}.`} Cerc gratuit la ${loc}, coordonat de ${c.profesor}.`,
      },
    },
  })
}

const Vecini: React.FC<{ titlu: string; lista: Cerc[]; cuLoc?: boolean }> = ({ titlu, lista, cuLoc }) =>
  lista.length ? (
    <section className="container sectiune-strans">
      <h2>{titlu}</h2>
      <ul className="vecini">
        {lista.map((c) => (
          <li key={c.slug}>
            <Link href={`/cercuri/${c.slug}`}>
              <Disc desen={c.desen} culoare={culoareDomeniu(c.domeniu)} />
              {cuLoc ? `${c.nume}, ${numeLoc(c.loc)}` : c.nume}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  ) : null

export default async function PaginaCerc({ params }: Args) {
  const c = await dupaSlug(params)
  if (!c) notFound()
  const loc = locuri.find((l) => l.id === c.loc)!
  const domeniu = domenii.find((d) => d.id === c.domeniu)!

  return (
    <article>
      <header className="antet">
        <div className="container">
          <div>
            <p className="inapoi">
              <Link href="/cercuri">Toate cercurile</Link>
            </p>
            <h1>{c.nume}</h1>
            <p className="intro">
              <strong>{loc.nume}.</strong> {c.rezumat ?? `Un cerc din domeniul „${domeniu.nume}”.`}
            </p>
            <p className="actiuni">
              <Link href="/inscriere" className="buton">
                Cum te înscrii
              </Link>
            </p>
          </div>
          <Disc desen={c.desen} culoare={domeniu.culoare} className="antet-disc" />
        </div>
      </header>

      <div className="container cerc-detalii">
        <div className="proza">
          <h2>Ce faci la cerc</h2>
          {c.descriere.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {!c.descriere.length && (
            <p>
              <Lipsa>
                prezentarea cercului. Site-ul oficial nu are încă un text despre el; întreabă la secretariat sau
                profesorul coordonator.
              </Lipsa>
            </p>
          )}
          {c.activitati.length > 0 && (
            <ul>
              {c.activitati.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          )}
          {c.nota && <p>{c.nota}</p>}
          {c.descriere.length > 0 && c.sursa && (
            <p className="mic">
              Rezumat după <a href={c.sursa}>prezentarea cercului de pe site-ul oficial</a>.
            </p>
          )}
        </div>
        <dl className="fapte fapte-lateral">
          <div>
            <dt>Profesor coordonator</dt>
            <dd>{c.profesor}</dd>
          </div>
          <div>
            <dt>Denumirea din ofertă</dt>
            <dd>
              {c.oferta}
              <p className="mic">Scrie-o la fel pe cererea de înscriere.</p>
            </dd>
          </div>
          <div>
            <dt>Pentru cine</dt>
            <dd>
              {c.varsta ? (
                <span className="majuscula">{c.varsta}</span>
              ) : (
                'Oferta 2026–2027 nu precizează vârsta. Întreabă profesorul coordonator.'
              )}
            </dd>
          </div>
          <div>
            <dt>Unde</dt>
            <dd>
              {loc.titlu}
              <br />
              {loc.adresa ?? <Lipsa>adresa clubului</Lipsa>}
              {loc.nota && <p className="mic">{loc.nota}</p>}
            </dd>
          </div>
          <div>
            <dt>Când</dt>
            <dd>
              <p>Profesorul coordonator îți comunică ziua și ora după ce înscrierea este finalizată.</p>
              <Lipsa>orarul 2026–2027</Lipsa>
            </dd>
          </div>
          <div>
            <dt>Cost</dt>
            <dd>Gratuit. Nu se percep taxe de înscriere sau de școlarizare.</dd>
          </div>
        </dl>
      </div>

      <Vecini
        titlu="Cercuri asemănătoare, în alte localități"
        lista={cercuri.filter((x) => x.desen === c.desen && x.loc !== c.loc)}
        cuLoc
      />
      <Vecini titlu={`Alte cercuri la ${loc.nume}`} lista={cercuri.filter((x) => x.loc === c.loc && x !== c)} />
    </article>
  )
}
