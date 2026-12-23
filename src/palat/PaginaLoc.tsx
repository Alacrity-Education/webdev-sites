import Link from 'next/link'
import React from 'react'

import { Adresa, Antet } from '@/blocks/palat'

import { CardCerc } from './Card'
import { cercuri, type Loc } from './date'
import { A, T } from './Text'

/** One town: its circles, then the house and the teachers. */
export const PaginaLoc: React.FC<{ loc: Loc }> = ({ loc }) => {
  const aici = cercuri.filter((c) => c.loc === loc.id)
  return (
    <>
      <Antet
        sus={<Link href="/cercuri">Toate cercurile</Link>}
        titlu={`Cercuri la ${loc.nume}`}
        text={`${aici.length} cercuri gratuite în anul școlar 2026–2027.`}
      />
      <section className="container sectiune">
        <h2 className="ascuns">Cercurile</h2>
        <ul className="carduri carduri-4">
          {aici.map((c) => (
            <CardCerc key={c.slug} cerc={c} faraLoc />
          ))}
        </ul>
        {loc.alteCercuri && (
          <p className="nota">
            <T>{loc.alteCercuri}</T>
          </p>
        )}
      </section>
      <section className="container sectiune doua-text">
        <h2>{loc.titlu}</h2>
        <div className="proza">
          <Adresa loc={loc} />
          <p>{loc.casa}</p>
          <p>
            <Link href={`/profesori#${loc.id}`}>Profesorii din {loc.nume}</Link>
          </p>
          <p>
            <A href={loc.sursa}>Un film despre club, pe site-ul oficial</A>
          </p>
        </div>
      </section>
    </>
  )
}
