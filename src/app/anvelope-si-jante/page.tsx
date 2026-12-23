import React from 'react'
import { Missing, PageHead, Tel } from '@/components/Bits'
import { points } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Anvelope și jante',
  'Anvelope și jante din tablă sau aliaj, din stoc sau la comandă, pentru turisme și autoutilitare. Echilibrat roți și îndreptat jante, în București.',
)

export default function Page() {
  return (
    <>
      <PageHead title="Anvelope și jante">
        <p className="lead">
          Auto Variant asigură din stoc sau la comandă orice tip și dimensiune de anvelope și jante, pentru turisme și
          autoutilitare.
        </p>
      </PageHead>
      <div className="wrap block split">
        <div>
          <h2>Cum cereți o ofertă</h2>
          <p>
            Întrebați la telefon, prin e-{'⁠'}mail sau la unul dintre punctele de lucru. Spuneți dimensiunea, mașina și câte
            bucăți vă trebuie.
          </p>
          <ul className="contacts">
            {points.map((p) => (
              <li key={p.id}>
                <h3>{p.street}</h3>
                <p>
                  <Tel className="big" to={p.phones[0]} />
                </p>
                <p>
                  <Tel to={p.phones[1]} />
                </p>
                <p>
                  <a href={`mailto:${p.email}`}>{p.email}</a>
                </p>
              </li>
            ))}
          </ul>
          <Missing>mărcile de anvelope și jante, prețurile și termenul de livrare la comandă.</Missing>
        </div>
        <div>
          <h2>Ce găsiți</h2>
          <ul className="ticks">
            <li>Anvelope pentru turisme și autoutilitare</li>
            <li>Jante din tablă</li>
            <li>Jante din aliaj</li>
          </ul>
          <h2>Garanție</h2>
          <p>Firma anunță: „pentru toate anvelopele asigurăm 3 ani garanție”. Cereți condițiile la cumpărare.</p>
        </div>
      </div>
      <section className="tint">
        <div className="wrap block">
          <h2>Lucrări la roți</h2>
          <p>La ambele adrese:</p>
          <ul className="ticks wide">
            <li>Echilibrat roți</li>
            <li>Îndreptat jante aliaj</li>
            <li>Roluit jante tablă</li>
            <li>Presiune cu azot</li>
          </ul>
          <p>Firma anunță și montarea și demontarea roților, precum și servicii de vulcanizare.</p>
          <Missing>prețurile pentru aceste lucrări. Până atunci, întrebați la telefon.</Missing>
          <p>
            După schimbarea anvelopelor, firma recomandă <a href="/geometrie-roti">verificarea geometriei roților</a>.
          </p>
        </div>
      </section>
    </>
  )
}
