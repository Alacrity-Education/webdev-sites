import React from 'react'
import { joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: phones, e-mail and address. */
export async function ContactBand({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="contact-band" id="oferta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <address>
          {c.phones.map((p) => (
            <a className="big-phone" href={p.href} key={p.href}>
              {p.value}
            </a>
          ))}
          <a href={`mailto:${c.email}`}>{c.email}</a>
          <span>{joined(c.address.join(', '))}</span>
        </address>
      </div>
    </section>
  )
}
