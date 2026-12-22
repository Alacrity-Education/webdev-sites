import React from 'react'
import { A, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for a price: every phone number, and the form on the company's own site. */
export async function Offer({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band offer" id="pret">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
          <p>
            <A href={c.form}>Formularul de contact de pe site-ul oficial</A>
          </p>
        </div>
        <ul className="phones">
          {c.phones.map((p) => (
            <li key={p.href}>
              <a href={p.href}>{p.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
