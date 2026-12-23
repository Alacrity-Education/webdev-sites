import React from 'react'
import { Address, Hours, Missing, Out, PageHead, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Contact',
  'Klass Auto-Moto, Bacău, Gherăiești, str. Arinilor nr. 1C. Service și ITP: 0742 180 355, luni–vineri, 08:00–16:30.',
)

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <section className="wrap two block">
        <div>
          <h2>Telefon, service și ITP</h2>
          <p>
            <Tel className="big" />
          </p>
          <p>Sunați pentru preț și pentru ora la care puteți veni.</p>
          <h2>E-mail</h2>
          <p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <h2>Facebook</h2>
          <p>
            <Out href={company.facebook}>Klass Auto</Out>
          </p>
        </div>
        <div>
          <h2>Adresa</h2>
          <Address />
          <p>
            <Out className="more" href={company.map}>
              Căutați strada pe Google Maps
            </Out>
          </p>
          <p>Dacă nu găsiți locul, sunați-ne pentru indicații.</p>
          <h2>Program</h2>
          <Hours />
          <p>Sunați înainte să veniți.</p>
          <Missing>programul de sâmbătă și duminică.</Missing>
          <h2>Firma</h2>
          <p>{company.legal}</p>
          <Missing>codul fiscal și numărul de înregistrare.</Missing>
        </div>
      </section>
    </>
  )
}
