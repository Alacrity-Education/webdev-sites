import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** Every way to reach the company. */
export async function ContactList() {
  const c = await getGlobal<Contact>('contact')
  return (
    <dl className="contact-list">
      <div>
        <dt>Telefon</dt>
        <dd>
          <a className="big-phone" href={c.phone.href}>
            {c.phone.value}
          </a>
        </dd>
      </div>
      <div>
        <dt>E-mail</dt>
        <dd>
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </dd>
      </div>
      <div>
        <dt>Fax</dt>
        <dd className="nowrap">{c.fax}</dd>
      </div>
      <div>
        <dt>Sediu</dt>
        {c.address.map((l) => (
          <dd key={l}>{joined(l)}</dd>
        ))}
      </div>
    </dl>
  )
}
