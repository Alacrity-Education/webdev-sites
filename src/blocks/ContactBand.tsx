import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: the phone number first, then every other way to reach the company. */
export async function ContactBand({ title, text }: { title: string; text: string[] }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band offer" id="oferta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <Paragraphs text={text} />
        </div>
        <div>
          {c.phones.map((p) => (
            <a className="offer-phone" href={p.href} key={p.href}>
              {p.value}
            </a>
          ))}
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <p>{joined(c.address.join(', '))}</p>
          <p>{c.hours}. Sunați înainte de a veni la sediu.</p>
        </div>
      </div>
    </section>
  )
}
