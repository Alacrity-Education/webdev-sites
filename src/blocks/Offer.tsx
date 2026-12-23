import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: phone, or an e-mail with the questions already written. */
export async function Offer({
  title = 'Cereți o ofertă',
  text,
  subject = 'Cerere de ofertă',
  ask = ['Produsul:', 'Cantitatea:', 'Locul livrării:'],
}: {
  title?: string
  text?: string
  subject?: string
  ask?: string[]
}) {
  const c = await getGlobal<Contact>('contact')
  const body = [...ask, 'Telefonul dumneavoastră:'].join('\r\n')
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
            { label: 'Scrieți un e-mail', href: `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` },
          ]}
        />
      </div>
    </section>
  )
}
