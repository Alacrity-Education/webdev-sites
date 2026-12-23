import React from 'react'
import { CallButton, Guarantee, Missing, PageHead, Photo } from '@/components/Bits'
import { Car, type Part } from '@/components/Car'
import { brands, published } from '@/site/company'
import { pageMeta } from '@/site/meta'
import { photos } from '@/site/photos'

export const metadata = pageMeta(
  'Servicii',
  'Schimbare de parbrize, geamuri laterale și lunete, service mobil în București și împrejurimi, garanție la montaj, decontare directă a daunelor.',
)

const parts: { part: Part; name: string; text: string }[] = [
  { part: 'parbriz', name: 'Parbrize', text: 'Geamul din față. Importăm orice tip sau model de parbriz.' },
  { part: 'laterale', name: 'Geamuri laterale', text: 'Geamurile de pe părțile mașinii.' },
  { part: 'luneta', name: 'Lunete', text: 'Geamul din spate.' },
]

export default function Page() {
  return (
    <>
      <PageHead title="Servicii">
        <p className="lead">
          Schimbăm geamuri pentru orice tip de autoturism, pentru camioane și autocare, în cel mai scurt timp posibil.
        </p>
      </PageHead>
      <section aria-label="Ce geamuri schimbăm" className="wrap block">
        <ul className="parts">
          {parts.map((p) => (
            <li key={p.part}>
              <Car part={p.part} />
              <h2>{p.name}</h2>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="tint" id="la-domiciliu">
        <div className="wrap block split">
          <div>
            <h2>Montaj la adresa dumneavoastră</h2>
            <p>
              La cerere, când există condiții, montăm geamurile la domiciliul sau la service-⁠ul dumneavoastră. Pentru acest
              lucru nu percepem nicio taxă.
            </p>
            <p>Service-ul mobil se deplasează în București și în împrejurimi. Deplasarea se stabilește de comun acord.</p>
            <p>
              Sâmbăta, între <span className="nb">9:00 și 13:00</span>, lucrează doar service-⁠ul mobil.
            </p>
            <p className="source">
              Program și condiții din {published}. Confirmați-⁠le la telefon.
            </p>
            <p>
              <CallButton />
            </p>
          </div>
          <Photo photo={photos.coupeFront} />
        </div>
      </section>

      <section className="wrap block two">
        <div id="garantie">
          <h2>Garanția montajului</h2>
          <Guarantee />
        </div>
        <div id="marci">
          <h2>Mărci de parbrize</h2>
          <ul className="marks">
            {brands.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className="source">
            Listă din {published}. Întrebați la telefon ce marcă este disponibilă pentru mașina dumneavoastră.
          </p>
        </div>
      </section>

      <section className="wrap block two ruled">
        <div id="decontare">
          <h2>Decontare directă a daunelor</h2>
          <p>
            Dacă geamul se plătește din asigurare, facem decontare directă a daunei. Condiții din {published}. Confirmați la telefon dacă lucrăm cu asigurătorul dumneavoastră și ce acte vă trebuie.
          </p>
        </div>
        <div id="tarife">
          <h2>Tarife</h2>
          <p>Cereți prețul la telefon, pentru mașina și geamul dumneavoastră.</p>
          <Missing>tarife orientative pentru parbrize, geamuri laterale și lunete.</Missing>
        </div>
      </section>
    </>
  )
}
