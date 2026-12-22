import React from 'react'
import { Address, Head, Mail, MapLink, Missing, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Contact: 021 337 32 37, București | Infra Plan',
  'Infra Plan S.R.L., Str. Jiului nr. 143, et. 1, ap. 2, sector 1, București. Telefon 021 337 32 37 și 0372 715 566, e-mail office@infraplan.ro.',
)

export default function Contact() {
  return (
    <>
      <Head title="Contact">
        <p>Sunați sau scrieți pentru o ofertă. Pentru intervenții, sunați.</p>
      </Head>
      <div className="wrap block two">
        <section>
          <h2>Telefon și e-mail</h2>
          <Tel className="big" />
          <Tel className="big" to={company.phone2} />
          <p>
            E-mail: <Mail />
          </p>
          <p>
            Fax: <span className="nb">{company.fax}</span>
          </p>
          <p>
            Pentru <a href="/interventii">intervenții gaze</a> sunați la <Tel />.
          </p>
        </section>
        <section>
          <h2>Adresă</h2>
          <Address />
          <p>
            <MapLink />
          </p>
          <Missing>programul secretariatului. Sunați înainte să veniți.</Missing>
          <h2>Date de identificare</h2>
          <dl className="facts">
            <dt>Denumire</dt>
            <dd>{company.legal}</dd>
            <dt>Registrul Comerțului</dt>
            <dd>{company.reg}</dd>
            <dt>Cod de înregistrare</dt>
            <dd>{company.vat}</dd>
          </dl>
        </section>
      </div>
    </>
  )
}
