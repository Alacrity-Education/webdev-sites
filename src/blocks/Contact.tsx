import React from 'react'
import { A, joined } from '@/components/Md'
import { getSite } from '@/data/site'
import { tel } from '@/utilities/phone'

/** Phones, address and hours. `form` links to the clinic's own message form. */
export const Contact: React.FC<{ title: string; note: string; form?: string }> = async ({ title, note, form }) => {
  const { contact } = await getSite()
  return (
    <>
      <h2>{title}</h2>
      <div className="contact">
        <div>
          <h3>Telefon</h3>
          <a className="big" href={tel(contact.phone)}>
            {contact.phone}
          </a>
          <a className="big" href={tel(contact.mobile)}>
            {contact.mobile}
          </a>
          <p>{joined(note)}</p>
        </div>
        <div>
          <h3>Adresa</h3>
          <address>
            <strong>{contact.address}</strong>
            <span className="line">{contact.addressMore}</span>
          </address>
          <p>
            <A href={contact.map}>Caută adresa pe hartă</A>
          </p>
        </div>
        <div>
          <h3>Program</h3>
          <p>
            <strong>{contact.days}</strong>
            <span className="line big">{contact.hours}</span>
          </p>
          <p>Programul se poate schimba. Sunați înainte de a veni.</p>
        </div>
        {form && (
          <div>
            <h3>Mesaj scris</h3>
            <p>
              <A href={form}>Formularul de contact al clinicii</A>
            </p>
          </div>
        )}
      </div>
    </>
  )
}
