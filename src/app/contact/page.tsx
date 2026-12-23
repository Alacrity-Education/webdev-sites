import React from 'react'
import { Address, MapLink, Missing, PageHead, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Contact | Cibatex, Timișoara',
  'Cibatex, Str. Horea, nr. 8, Timișoara. Telefon: 0256 473 311. Fax: 0256 407 235.',
)

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap split contact">
        <section>
          <h2>Telefon</h2>
          <Tel className="big" />
          <p>
            Fax: <span className="nb">{company.fax}</span>
          </p>
          <p>Sunați înainte să veniți, ca să aflați programul atelierului.</p>
          <Missing>programul de lucru și adresa de e-mail.</Missing>
        </section>
        <section>
          <h2>Adresă</h2>
          <p className="strong">{company.legal}</p>
          <Address />
          <p>
            Atelierul este pe Strada Horea, în zona Bulevardului Cetății și a Străzii Gheorghe
            Lazăr.
          </p>
          <MapLink className="button plain" />
        </section>
      </div>
    </>
  )
}
