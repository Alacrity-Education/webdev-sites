import type { Metadata } from 'next'
import React from 'react'
import { Call, Missing, PageHead, Photo } from '@/components/Bits'
import { itpTools } from '@/site/services'

export const metadata: Metadata = {
  title: 'ITP',
  description: 'Inspecția tehnică periodică la Mancar Motors, Str. Alexandru Alexandridi nr. 2, Constanța. Telefon 0241 619 126.',
}

export default function Itp() {
  return (
    <>
      <PageHead title="ITP">
        <p>
          Inspecția tehnică periodică se face la aceeași adresă cu atelierul: <span className="nb">Str. Alexandru Alexandridi nr. 2</span>,
          Zona Baba Novac.
        </p>
        <p>Lucrările și dotările sunt cele de pe site-ul oficial, fără dată. Confirmați la telefon.</p>
        <Call />
      </PageHead>
      <section className="wrap split block">
        <Photo eager name="itp-masina" sizes="(min-width: 900px) 580px, 100vw" />
        <div>
          <h2>Dotările stației</h2>
          <ul className="dots">
            {itpTools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Missing>programul stației, tarifele, categoriile de vehicule și actele de adus.</Missing>
        </div>
      </section>
      <section className="wrap block">
        <div className="grid two">
          <Photo name="itp-tester" sizes="50vw" />
          <Photo name="itp-calculator" sizes="50vw" />
        </div>
      </section>
    </>
  )
}
