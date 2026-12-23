import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to order: the phone number in large type, then e-mail and the company's own request form. */
export async function Offer({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="offer" id="oferta">
      <div className="wrap">
        <div>
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <div>
          <a className="offer-phone" href={c.phones[0]!.href}>
            {c.phones[0]!.label}
          </a>
          <p>
            <A href={c.form.href}>{c.form.label}</A>
            <br />
            <A href={`mailto:${c.email}`}>{c.email}</A>
          </p>
        </div>
      </div>
    </section>
  )
}
