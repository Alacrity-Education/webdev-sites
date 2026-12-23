import type { Metadata } from 'next'
import React from 'react'
import { Call, Missing, PageHead, Smart2 } from '@/components/Bits'
import { services } from '@/site/services'

export const metadata: Metadata = {
  title: 'Servicii',
  description:
    'Verificări, montaj și service pentru tahografe, limitatoare de viteză, încălzitoare Webasto și Eberspächer, GPS, contorizarea combustibilului, stații CB și aer condiționat staționar.',
}

export default function Services() {
  return (
    <>
      <PageHead title="Servicii">
        <p>Tahografe și alte echipamente pentru transportul rutier, la punctul de lucru din Timișoara.</p>
      </PageHead>
      <div className="wrap sections">
        {services.map((s) => (
          <section id={s.id} key={s.id}>
            <h2>{s.title}</h2>
            <ul className="dots">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
        ))}
        <Missing>
          tarifele, cât durează o verificare și ce documente trebuie aduse. Până atunci, întrebați la telefon.
        </Missing>
      </div>
      <section className="tint" id="smart-2">
        <div className="wrap block">
          <h2>Tahografele smart 2: termene</h2>
          <Smart2 />
        </div>
      </section>
      <Call>Programați o verificare</Call>
    </>
  )
}
