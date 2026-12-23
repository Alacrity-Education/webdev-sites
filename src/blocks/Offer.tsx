import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: the page that explains it, and the phone. */
export async function Offer({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="offer">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <Buttons
          actions={[
            { label: 'Cereți o ofertă', href: '/contact#oferta' },
            { label: `Sunați: ${c.phone.label}`, href: c.phone.href },
          ]}
        />
      </div>
    </section>
  )
}
