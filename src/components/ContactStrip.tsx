import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact, Lang } from '@/types'
import { A, joined } from './Md'

/** Phones, e-mail and address in one row under the first screen. */
export async function ContactStrip({ lang }: { lang: Lang }) {
  const c = await getGlobal<Contact>('contact')
  const [phone, mail, address] = lang === 'ro' ? ['Telefon', 'E-mail', 'Adresă'] : ['Phone', 'E-mail', 'Address']
  return (
    <address className="strip">
      <dl className="wrap">
        <div>
          <dt>{phone}</dt>
          {c.phones[lang].map((p) => (
            <dd key={p.href}>
              <A href={p.href}>{p.label}</A>
            </dd>
          ))}
        </div>
        <div>
          <dt>{mail}</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>{address}</dt>
          {c.address[lang].map((l) => (
            <dd key={l}>{joined(l)}</dd>
          ))}
        </div>
      </dl>
    </address>
  )
}
