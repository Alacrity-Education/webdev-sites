import React from 'react'
import { Missing, Out, PageHead, PointCard } from '@/components/Bits'
import { official, points } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Contact',
  'Auto Variant, București: Bd. Ion Mihalache 259, telefon 0784 291 851, și Șos. Petricani 24, telefon 0766 773 511. Program și servicii.',
)

export default function Page() {
  return (
    <>
      <PageHead title="Contact">
        <p>Programul este cel publicat de firmă, fără dată. Sunați înainte să veniți, mai ales de sărbători.</p>
      </PageHead>
      <div className="wrap block two">
        {points.map((p) => (
          <section className="point" id={p.id} key={p.id}>
            <PointCard point={p}>
              <p>
                <Out href={p.map}>Căutați adresa pe Google Maps</Out>
              </p>
              <p>
                E-{'⁠'}mail: <a href={`mailto:${p.email}`}>{p.email}</a>
              </p>
              {p.fax && (
                <p>
                  Fax: <span className="nb">{p.fax}</span>
                </p>
              )}
              <h3>Servicii la această adresă</h3>
              <ul className="ticks">
                {p.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {p.id === 'petricani' && (
                <p className="source">În textul de prezentare al firmei, numărul apare și ca 24 B.</p>
              )}
            </PointCard>
          </section>
        ))}
      </div>
      <section className="tint">
        <div className="wrap block">
          <h2>Firma</h2>
          <p>AUTO VARIANT SRL, înființată în anul 2008.</p>
          <p>
            Site oficial: <Out href={official}>autovariant.ro</Out>
          </p>
          <Missing>codul fiscal, sediul social și modalitățile de plată.</Missing>
        </div>
      </section>
    </>
  )
}
