import React from 'react'
import { getGlobal } from '@/data/site'
import { joined } from '@/components/Md'
import type { Contact } from '@/types'

/** How to ask for an offer: both phone numbers and the e-mail address. */
export async function Offer({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="offer">
      <div className="wrap offer-row">
        <div>
          <h2>{title}</h2>
          <p>{joined(text)}</p>
        </div>
        <ul>
          {[...c.phones, c.email].map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
