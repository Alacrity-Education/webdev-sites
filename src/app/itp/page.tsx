import type { Metadata } from 'next'
import React from 'react'
import { Address, HoursNote, ItpHours, MapLink, PageHead, Prices, PricesNote, Tel } from '@/components/Bits'
import { company } from '@/site/company'

export const metadata: Metadata = {
  title: 'Detalii ITP',
  description: 'Tarife și program pentru inspecția tehnică periodică la Imaxim, Str. Apelor, colț cu Mihai Bravu, Ploiești.',
}

export default function Itp() {
  return (
    <>
      <PageHead title="Detalii ITP">
        <p>Inspecția tehnică periodică este o verificare complexă a autovehiculului.</p>
      </PageHead>
      <section className="wrap block">
        <h2>Tarife</h2>
        <Prices />
        <PricesNote />
        <p className="source">Coloanele „Rev.” sunt prescurtate ca pe site-ul firmei. Întrebați la telefon ce cuprinde fiecare.</p>
      </section>
      <section className="wrap block">
        <h2>Dacă mașina este respinsă</h2>
        <p>
          Aveți dreptul ca în 30 de zile, după reparațiile necesare, să vă prezentați la o re‑verificare a sistemelor
          reparate, la aceeași stație ITP, cu tarife reduse.
        </p>
      </section>
      <section className="tint">
        <div className="wrap facts">
          <div>
            <h2>Program</h2>
            <ItpHours />
            <HoursNote />
          </div>
          <div>
            <h2>Telefon</h2>
            <ul className="lines">
              <li>
                <Tel to={company.booking}>Recepții și programări: </Tel>
              </li>
              <li>
                <Tel to={company.office}>Detalii: </Tel>
              </li>
            </ul>
          </div>
          <div>
            <h2>Adresa</h2>
            <Address />
            <MapLink />
          </div>
        </div>
      </section>
    </>
  )
}
