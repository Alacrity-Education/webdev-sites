import type { Metadata } from 'next'

import { FAX, NAME, PHONE_HOURS, PLACES } from '@content/company'

import { CallButton, Facebook, Mail, OfferMail, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Mc Daniels: telefon 0752 009 584, luni–vineri 09:00–16:00. Punct de lucru în Carei, Calea Armatei Române nr. 10.',
}

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" lead={NAME} />
      <div className="wrap section contact">
        <section className="flow">
          <h2>Telefon și e-mail</h2>
          <p className="big"><Tel /></p>
          <p>{PHONE_HOURS}</p>
          <dl className="facts">
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Fax</dt><dd className="nowrap">{FAX}</dd></div>
            <div><dt>Noutăți</dt><dd><Facebook /></dd></div>
          </dl>
          <p className="buttons"><CallButton /> <OfferMail /></p>
        </section>
        <section className="flow">
          <h2>Adrese</h2>
          {PLACES.map((p) => (
            <address key={p.label}>
              <strong>{p.label}</strong><br />
              {p.street}, {p.town}<br />
              <a href={p.map}>Caută adresa pe hartă<span className="sr">: {p.street}, {p.town}</span></a>
            </address>
          ))}
        </section>
      </div>
    </>
  )
}
