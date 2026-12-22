import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { cercuri, DOMENII, LOCURI, NUME_ZI, sedinta, ZILE } from '@/site/cercuri'
import { Pictograma } from '@/site/Pictograma'
import { Poza } from '@/site/Poza'
import { A, Lipsa, tipo } from '@/site/Text'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ cerc: string }> }

export const dynamicParams = false
export const generateStaticParams = () => cercuri.map((c) => ({ cerc: c.id }))

const loc = (id: string) => LOCURI.find((l) => l.id === id)!

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { cerc } = await params
  const c = cercuri.find((x) => x.id === cerc)
  if (!c) return {}
  return generateMeta({
    doc: {
      meta: {
        title: c.loc === 'satu-mare' ? c.nume : `${c.nume}, ${loc(c.loc).nume}`,
        description: `Cercul ${c.nume}, ${loc(c.loc).unde} ${loc(c.loc).nume}, prof. ${c.profesor}: grupe, orar 2026–2027 și înscriere.`,
      },
    },
    path: `/cercuri/${c.id}`,
  })
}

export default async function PaginaCerc({ params }: Args) {
  const { cerc } = await params
  const c = cercuri.find((x) => x.id === cerc)
  if (!c) notFound()
  const l = loc(c.loc)
  return (
    <>
      <div className="antet">
        <div className="container antet-cerc">
          <div>
            <p className="inapoi">
              <Link href="/cercuri">Toate cercurile</Link>
            </p>
            <h1>{tipo(c.nume)}</h1>
            <p className="intro">
              prof. {c.profesor}
              <br />
              {l.unde} {l.nume}
            </p>
          </div>
          <Pictograma id={c.domeniu} />
        </div>
      </div>
      <div className="container cerc">
        <div className="cerc-text">
          <section>
            <h2>Orar 2026–2027</h2>
            {c.orar ? (
              <dl className="orar-cerc">
                {ZILE.filter((z) => c.orar![z]).map((z) => (
                  <div key={z}>
                    <dt>{NUME_ZI[z]}</dt>
                    <dd>
                      {c.orar![z]!.map((s) => {
                        const x = sedinta(s)
                        return (
                          <p key={s}>
                            <b>{x.ore}</b> {tipo(x.grupa)}
                          </p>
                        )
                      })}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <Lipsa>orarul cercului.</Lipsa>
            )}
            {!c.grupe && <Lipsa>vârsta copiilor și nivelul grupelor.</Lipsa>}
            {c.nota && <p className="mic">{tipo(c.nota)}</p>}
          </section>
          <section>
            <h2>Despre cerc</h2>
            {c.descriere?.map((p) => <p key={p}>{tipo(p)}</p>) ?? <Lipsa>descrierea cercului.</Lipsa>}
            {c.lista && (
              <>
                <h3>{c.lista.titlu}</h3>
                <ul className="lista">
                  {c.lista.puncte.map((p) => (
                    <li key={p}>{tipo(p)}</li>
                  ))}
                </ul>
              </>
            )}
            {c.sursa && <p className="mic">{tipo(c.sursa)}</p>}
            {(c.pdf || c.link) && (
              <ul className="documente">
                {c.pdf && (
                  <li>
                    <A href={c.pdf}>Prezentarea cercului (PDF)</A>
                  </li>
                )}
                {c.link && (
                  <li>
                    <A href={c.link.url}>{c.link.label}</A>
                  </li>
                )}
              </ul>
            )}
          </section>
        </div>
        <aside>
          {[c.poza, c.poza2].map(
            (p) =>
              p && (
                <figure key={p}>
                  <Poza id={p} sizes="(min-width: 64rem) 26rem, 100vw" />
                </figure>
              ),
          )}
          {c.poza && <p className="mic">{c.poza2 ? 'Fotografii' : 'Fotografie'} de arhivă.</p>}
          <div className="card">
            <h2>Vrei să te înscrii?</h2>
            <p>{tipo('Înscrierile se fac tot anul școlar. Completează câte o fișă pentru fiecare cerc.')}</p>
            <p>
              <Link href="/inscriere" className="buton">
                Cum te înscrii
              </Link>
            </p>
            {c.loc !== 'satu-mare' && <Lipsa>{`unde se fac înscrierile pentru ${l.nume}. Până atunci, întreabă la Palat.`}</Lipsa>}
            <p>
              Întrebări: <a href="tel:+40361802171">0361 802 171</a>
            </p>
          </div>
          <p>
            Vezi și:{' '}
            <a href={`/cercuri?domeniu=${c.domeniu}`}>{DOMENII.find((d) => d.id === c.domeniu)!.nume}</a>
          </p>
        </aside>
      </div>
    </>
  )
}
