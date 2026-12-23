import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: phone and e-mail. */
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
        <Buttons
          actions={[
            { label: `Sunați: ${c.phone.label}`, href: c.phone.href },
            { label: c.email, href: `mailto:${c.email}?subject=${encodeURIComponent('Cerere de ofertă')}` },
          ]}
        />
      </div>
    </section>
  )
}
