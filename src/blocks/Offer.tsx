import React from 'react'
import { joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: the phone and the e-mail address, on the brand's red. */
export async function Offer({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="offer">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <p className="offer-ways">
          <a className="offer-phone" href={c.phone.href}>
            {c.phone.label}
          </a>
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </p>
      </div>
    </section>
  )
}
