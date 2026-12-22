import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { Antet } from '@/blocks/blocuri'
import { cercuri, domenii, locuri, ore, paginaOficiala, profesorii, tel, ZILE } from '@/site/date'
import { Foto, fotoDupaId } from '@/site/Foto'
import { A, Lipsa, T, tipo } from '@/site/Text'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ cerc: string }> }

export const generateStaticParams = () => cercuri.map((c) => ({ cerc: c.slug }))

const gaseste = async (params: Args['params']) => {
  const { cerc: slug } = await params
  return cercuri.find((c) => c.slug === slug)
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const c = await gaseste(params)
  if (!c) return {}
  const loc = locuri.find((l) => l.id === c.loc)!
  return generateMeta({
    path: `/cercuri/${c.slug}`,
    doc: {
      meta: {
        title: `${c.nume}, ${loc.nume}`,
        description: `${c.rezumat} Cerc gratuit la ${loc.titlu}, condus de ${profesorii(c)}.`,
      },
    },
  })
}

export default async function PaginaCerc({ params }: Args) {
  const c = await gaseste(params)
  if (!c) notFound()
  const loc = locuri.find((l) => l.id === c.loc)!
  const domeniu = domenii.find((d) => d.id === c.domeniu)
  const vecini = cercuri.filter((x) => x !== c && x.loc === c.loc && x.domeniu === c.domeniu)
  const foto = c.foto ? await fotoDupaId(c.foto) : null

  return (
    <article>
      <Antet
        sus={
          domeniu ? (
            <Link href={`/cercuri#${domeniu.id}`}>{domeniu.nume}</Link>
          ) : (
            <Link href={`/structuri#${loc.id}`}>{loc.titlu}</Link>
          )
        }
        titlu={c.nume}
        text={c.rezumat}
      />
      <div className="container cerc">
        <div className="proza">
          {foto && <Foto foto={foto} sizes="(min-width: 64rem) 42rem, 100vw" prima />}
          {c.descriere.map((p) => (
            <p key={p}>
              <T>{p}</T>
            </p>
          ))}
          {c.activitati.length > 0 && (
            <ul>
              {c.activitati.map((a) => (
                <li key={a}>{tipo(a)}</li>
              ))}
            </ul>
          )}
          {c.lipsa && <Lipsa>{c.lipsa}</Lipsa>}
          {(c.selectie || c.medical || c.nota) && (
            <>
              <h2>La înscriere</h2>
              {c.selectie && <p>În anul școlar 2026–2027 admiterea s-a făcut prin selecție, după depunerea cererii.</p>}
              {c.medical && !c.nota && <p>Ai nevoie de o adeverință medicală cu mențiunea „Clinic sănătos”.</p>}
              {c.nota && <p>{tipo(c.nota)}</p>}
              <p>
                <Link href="/inscriere">Cum te înscrii</Link>
              </p>
            </>
          )}
          <p className="mic">
            Rezumat după <A href={paginaOficiala(c)}>pagina cercului</A>
          </p>
        </div>
        <div className="cerc-lateral">
          <h2>Orar 2026–2027</h2>
          {c.profesori.map((p) => (
            <table key={p.profesor} className="orar-cerc">
              <caption>
                {c.profesori.length > 1 ? 'Grupele prof. ' : 'Prof. '}
                {p.profesor}
              </caption>
              <tbody>
                {ZILE.map((z, i) => (
                  <tr key={z} data-gol={!p.orar[i]!.length || undefined}>
                    <th scope="row">{z}</th>
                    <td>{p.orar[i]!.length ? tipo(ore(p.orar[i]!)) : 'nu sunt ore'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
          <dl className="fapte">
            {c.varsta && (
              <div>
                <dt>Vârsta</dt>
                <dd className="majuscula">{tipo(c.varsta)}</dd>
              </div>
            )}
            <div>
              <dt>Unde</dt>
              <dd>
                {loc.titlu}
                <br />
                {tipo(loc.adresa)}
                {loc.telefon && (
                  <>
                    <br />
                    <a href={tel(loc.telefon)}>{loc.telefon}</a>
                  </>
                )}
              </dd>
            </div>
            <div>
              <dt>Cost</dt>
              <dd>Gratuit</dd>
            </div>
          </dl>
        </div>
      </div>
      {vecini.length > 0 && (
        <nav className="container sectiune vecini" aria-label="Alte cercuri">
          <h2>{domeniu ? `Alte cercuri din ${domeniu.nume.toLowerCase()}` : `Alte cercuri la ${loc.titlu}`}</h2>
          <ul>
            {vecini.map((x) => (
              <li key={x.slug}>
                <Link href={`/cercuri/${x.slug}`}>{tipo(x.nume)}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  )
}
