import React from 'react'
import { Address, Hours, Missing, Out, PageHead, Tel } from '@/components/Bits'
import { email, fax, mapSearch, phones } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Contact',
  'MCC AutoGlass, Strada Spătaru Preda nr. 7A, sector 5, București. Telefon 0734 310 330.',
)

export default function Page() {
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap block two">
        <section>
          <h2>Telefon</h2>
          <ul className="phones">
            {phones.map((p) => (
              <li key={p.show}>
                <Tel to={p} />
                <span>{p.who}</span>
              </li>
            ))}
          </ul>
          <p>
            E-⁠mail: <a href={`mailto:${email}`}>{email}</a>
          </p>
          <p>
            Fax: <span className="nb">{fax}</span>
          </p>
        </section>
        <div>
          <section>
            <h2>Adresă</h2>
            <Address />
            <p>
              <Out href={mapSearch}>Căutați adresa pe Google Maps</Out>
            </p>
          </section>
          <section>
            <Hours heading />
          </section>
        </div>
      </div>
      <section className="wrap block ruled">
        <h2>Date de firmă</h2>
        <p>MCC AutoGlass S.R.L.</p>
        <Missing>codul fiscal și numărul de la registrul comerțului.</Missing>
      </section>
    </>
  )
}
