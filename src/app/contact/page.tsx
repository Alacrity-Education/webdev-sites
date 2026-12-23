import React from 'react'
import { Address, Hours, Mail, Out, PageHead, Photo, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Contact',
  'Auto-Dom, str. Plopilor nr. 19, Luduș, jud. Mureș. Service: 0746 133 450, telefon/fax 0265 413 561. Luni–vineri, 8:00–17:00.',
)

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />

      <section className="wrap split block">
        <div>
          <h2>Programări</h2>
          <p>Autoturisme și utilitare: reparații mecanice și electrice, tinichigerie, vopsitorie.</p>
          <Tel className="number" to={company.service} />
          <p>
            Telefon/fax: <Tel to={company.desk} />
            <br />
            E-⁠mail: <Mail to={company.serviceMail} />
          </p>
          <p>
            Pentru camioane, remorci și utilaje agricole, sunați înainte șeful de service, la{' '}
            <Tel to={company.chief.phone} />, și întrebați unde aduceți vehiculul.
          </p>
        </div>
        <div>
          <h2>Sediu și atelier auto</h2>
          <Address />
          <p>
            <Out href={company.map}>Căutați adresa pe Google Maps</Out>
          </p>
          <h2>Program</h2>
          <Hours />
        </div>
      </section>

      <section className="tint">
        <div className="wrap block">
          <h2>Persoane și birouri</h2>
          <div className="people">
            <div>
              <h3>Șef service</h3>
              <p>{company.chief.name}</p>
              <p>
                <Tel to={company.chief.phone} />
                <br />
                <Tel to={company.desk} />
                <br />
                <Mail to={company.chief.mail} />
              </p>
            </div>
            <div>
              <h3>Contabilitate</h3>
              <p>
                <Tel to={company.office} />
                <br />
                <Mail to={company.accountsMail} />
              </p>
            </div>
            <div>
              <h3>Administrator</h3>
              <p>{company.manager.name}</p>
              <p>
                <Tel to={company.office} />
                <br />
                <Mail to={company.manager.mail} />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap block">
        <figure className="find">
          <Photo name="fata" />
          <figcaption>
            Așa arată atelierul din curte: porțile cu firma AD GARAGE și clădirea cu triunghiul roșu{' '}
            <span className="nb">AUTO-DOM</span>.
          </figcaption>
        </figure>
      </section>
    </>
  )
}
