import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: by phone or e-mail, with the address. */
export async function Offer({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="offer" id="oferta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <Buttons
          actions={[
            { label: `Sunați: ${c.phone.label}`, href: c.phone.href },
            { label: 'Adresa și alte date', href: '/contact' },
          ]}
        />
      </div>
    </section>
  )
}
