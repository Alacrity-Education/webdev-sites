import type { Metadata } from 'next'
import React from 'react'
import { Address, Mail, PageHead, Tel } from '@/components/Bits'
import { emails, phones } from '@/site/company'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Automarc Service S.R.L., Bistrița: telefoanele stației ITP, ale service-ului și ale magazinului de piese, e-mail și datele firmei.',
}

export default function About() {
  return (
    <>
      <PageHead title="Despre noi">
        <p>
          Automarc Service este o firmă din Bistrița cu magazin de piese auto, service auto și stație ITP. Magazinul este pe Str.
          General Grigore Bălan, iar service-⁠ul și stația ITP pe Str. Lucian Blaga.
        </p>
      </PageHead>
      <section className="wrap first" id="telefoane">
        <h2>Telefoane și e-⁠mail</h2>
        <div className="three">
          <div>
            <h3>ITP</h3>
            <Address of="service" />
            <p>
              <Tel className="big" to={phones.itp} />
            </p>
          </div>
          <div>
            <h3>Service auto</h3>
            <Address of="service" />
            <p>
              <Tel className="big" to={phones.service} />
            </p>
            <p>
              Mobil: <Tel to={phones.serviceMobile[0]} />, <Tel to={phones.serviceMobile[1]} />
            </p>
            <p>
              Telefon și fax: <Tel to={phones.serviceFax} />
            </p>
            <p>
              <Mail to={emails.service} />
            </p>
          </div>
          <div>
            <h3>Magazin de piese</h3>
            <Address of="shop" />
            <p>
              <Tel className="big" to={phones.shop} />
            </p>            <p>
              <Mail to={emails.shop} />
            </p>          </div>
        </div>
        <h3 className="after">Telefoane</h3>
        <p>
          {phones.others.map((p, i) => (
            <React.Fragment key={p.href}>
              {i > 0 && ', '}
              <Tel to={p} />
            </React.Fragment>
          ))}
        </p>
      </section>
      <section className="tint">
        <div className="wrap">
          <h2>Datele firmei</h2>
          <dl className="facts wide">
            <dt>Denumire</dt>
            <dd>AUTOMARC SERVICE S.R.L.</dd>
            <dt>CIF</dt>
            <dd>RO 5684864</dd>
            <dt>Registrul comerțului</dt>
            <dd>J06/345/1994</dd>
            <dt>Capital social</dt>
            <dd>325 RON</dd>
            <dt>Sediu social</dt>
            <dd>
              <Address of="shop" />
            </dd>
            <dt>E-⁠mail</dt>
            <dd>
              <Mail to={emails.office} />
            </dd>
          </dl>
        </div>
      </section>
    </>
  )
}
