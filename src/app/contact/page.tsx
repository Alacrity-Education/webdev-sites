import React from 'react'
import { Address, Missing, Out, PageHead, Tel } from '@/components/Bits'
import { company, officialForm } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Contact',
  'AutoCSI, Bulevardul Muncii nr. 12, 400641 Cluj-Napoca. Telefon 0745 315 029, e-mail autocsi2009@gmail.com.',
)

export default function Contact() {
  return (
    <>
      <PageHead title="Contact">
        <p>
          <Tel className="number">
            <span className="sr">Telefon: </span>
          </Tel>
        </p>
      </PageHead>
      <div className="wrap block groups">
        <section className="split">
          <h2>Adresa</h2>
          <div>
            <Address />
            <p>
              <Out href={company.map}>Căutați adresa pe hartă</Out>
            </p>
          </div>
        </section>
        <section className="split">
          <h2>Program</h2>
          <div>
            <p>Sunați înainte de a veni la garaj.</p>
            <Missing>zilele și orele de lucru.</Missing>
          </div>
        </section>
        <section className="split">
          <h2>Mesaj scris</h2>
          <div>
            <p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <p>
              <Out href={officialForm}>Formularul de contact de pe autocsi.ro</Out>
            </p>
            <p>
              Dacă scrieți despre o problemă a mașinii, trimiteți și <a href="/asistenta">datele mașinii</a>.
            </p>
          </div>
        </section>
        <section className="split">
          <h2>Datele firmei</h2>
          <div>
            <dl>
              <div>
                <dt>Cod de înregistrare fiscală</dt>
                <dd>{company.taxId}</dd>
              </div>
              <div>
                <dt>Registrul comerțului</dt>
                <dd>{company.register}</dd>
              </div>
            </dl>
            <Missing>denumirea juridică completă.</Missing>
          </div>
        </section>
      </div>
    </>
  )
}
