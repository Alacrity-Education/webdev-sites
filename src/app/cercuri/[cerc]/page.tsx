import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { Antet } from '@/blocks/palat'
import { CardCerc } from '@/palat/Card'
import { cercuri, domenii, locuri, numeLoc, type Cerc } from '@/palat/date'
import { PaginaLoc } from '@/palat/PaginaLoc'
import { Lipsa } from '@/palat/Text'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ cerc: string }> }

/** /cercuri/<circle> and /cercuri/<town>. */
export const generateStaticParams = () => [
  ...cercuri.map((c) => ({ cerc: c.slug })),
  ...locuri.map((l) => ({ cerc: l.id })),
]

const dupaSlug = async (params: Args['params']) => {
  const { cerc: slug } = await params
  return cercuri.find((c) => c.slug === slug)
}

const dupaLoc = async (params: Args['params']) => {
  const { cerc: slug } = await params
  return locuri.find((l) => l.id === slug)
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const c = await dupaSlug(params)
  if (!c) {
    const loc = await dupaLoc(params)
    if (!loc) return {}
    return generateMeta({
      path: `/cercuri/${loc.id}`,
      doc: {
        meta: {
          title: `Cercuri la ${loc.nume}`,
          description: `Cercurile gratuite de la ${loc.titlu} în anul școlar 2026–2027, cu profesori și adresă.`,
        },
      },
    })
  }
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

/** At most four neighbours; the town's page has the rest. */
const Vecini: React.FC<{ titlu: string; lista: Cerc[]; faraLoc?: boolean; children?: React.ReactNode }> = (p) =>
  p.lista.length ? (
    <section className="container sectiune">
      <h2>{p.titlu}</h2>
      <ul className="carduri carduri-4">
        {p.lista.slice(0, 4).map((c) => (
          <CardCerc key={c.slug} cerc={c} faraLoc={p.faraLoc} />
        ))}
      </ul>
      {p.children}
    </section>
  ) : null

export default async function PaginaCerc({ params }: Args) {
  const c = await dupaSlug(params)
  if (!c) {
    const loc = await dupaLoc(params)
    if (!loc) notFound()
    return <PaginaLoc loc={loc} />
  }
  const loc = locuri.find((l) => l.id === c.loc)!
  const domeniu = domenii.find((d) => d.id === c.domeniu)!

  return (
    <article>
      <Antet
        sus={
          <>
            <Link href="/cercuri">Cercuri</Link> / <Link href={`/cercuri/${loc.id}`}>{loc.nume}</Link>
          </>
        }
        titlu={c.nume}
        text={
          <>
            <strong>{loc.nume}.</strong> {c.rezumat ?? `Un cerc din domeniul „${domeniu.nume}”.`}
          </>
        }
        desen={c.desen}
        actiuni={[{ label: 'Cum te înscrii', url: '/inscriere' }]}
      />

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
            <dd>
              {c.profesor}
              {c.paginaProfesor && (
                <p className="mic">
                  <a href={c.paginaProfesor}>Pagina profesorului</a>
                </p>
              )}
            </dd>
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
        titlu={`Alte cercuri la ${loc.nume}`}
        lista={cercuri.filter((x) => x.loc === c.loc && x !== c)}
        faraLoc
      >
        <p className="actiuni">
          <Link href={`/cercuri/${loc.id}`} className="buton buton-simplu">
            Toate cercurile din {loc.nume}
          </Link>
        </p>
      </Vecini>
      <Vecini
        titlu="Cercuri asemănătoare, în alte localități"
        lista={cercuri.filter((x) => x.desen === c.desen && x.loc !== c.loc)}
      />
    </article>
  )
}
