import React from 'react'
import { getContact, Phones } from '@/components/ContactData'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Phones first, then e-mail and address, from content/globals/contact.json. */
export async function Contact(section: SectionProps) {
  const c = await getContact()
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="contact">
        <div className="contact-phones">
          <H>Telefon</H>
          <Phones phones={c.phones} />
          <p>
            Persoană de contact: <span className="keep">{c.person}</span>
          </p>
        </div>
        <div>
          <H>E-mail</H>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <div>
          <H>Adresă</H>
          {c.address.map((l) => (
            <p key={l}>{joined(l)}</p>
          ))}
          <p>
            <A href={c.map}>Căutați adresa pe hartă</A>
          </p>
        </div>
      </div>
    </Section>
  )
}
