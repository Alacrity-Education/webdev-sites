import React from 'react'
import { Phone } from '@/components/Phone'
import { getCompany } from '@/data/site'
import { Section } from './Section'

/** The contact page: numbers first, then the firm's details. */
export async function ContactCard() {
  const c = await getCompany()
  return (
    <Section>
      <div className="contact">
        <dl className="contact-main">
          <div>
            <dt>Telefon și fax</dt>
            <dd>
              <Phone href={c.phoneHref} number={c.phone} />
            </dd>
          </div>
          <div>
            <dt>Mobil</dt>
            <dd>
              <Phone href={c.mobileHref} number={c.mobile} />
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </dd>
          </div>
        </dl>
        <dl className="facts">
          <div>
            <dt>Firma</dt>
            <dd>{c.legalName}</dd>
          </div>
          <div>
            <dt>Localitatea</dt>
            <dd>{c.city}</dd>
          </div>
          <div>
            <dt>Adresa biroului</dt>
            <dd>
              <span className="todo">{c.addressMissing}</span>
              <br />
              Sunați înainte de a veni.
            </dd>
          </div>
          <div>
            <dt>Cod fiscal, registru</dt>
            <dd>{c.registration}</dd>
          </div>
        </dl>
      </div>
    </Section>
  )
}
