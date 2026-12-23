import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: phone, mobile, or e-mail with the questions already written. */
export async function Offer({ title = 'Cereți o ofertă', text, subject, questions }: { title?: string; text?: string; subject?: string; questions?: string[] }) {
  const c = await getGlobal<Contact>('contact')
  const body = (questions ?? ['Ce vă trebuie', 'Dimensiuni', 'Cantitate', 'Locul livrării', 'Telefonul dumneavoastră']).map((q) => `${q}: `).join('\r\n')
  const mail = `mailto:${c.email}?subject=${encodeURIComponent('Cerere de ofertă' + (subject ? `: ${subject}` : ''))}&body=${encodeURIComponent(body)}`
  return (
    <section className="offer" id="oferta">
      <div className="wrap offer-row">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text ?? c.offer}</Md>
          </p>
        </div>
        <Buttons
          actions={[
            { label: `Sunați: ${c.phone}`, href: c.phoneHref },
            { label: `Mobil: ${c.mobile}`, href: c.mobileHref },
            { label: 'Scrieți un e-mail', href: mail },
          ]}
        />
      </div>
    </section>
  )
}
