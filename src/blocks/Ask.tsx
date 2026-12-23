import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to order or ask for a price: phone, an e-mail with the questions already written, or the customer account. */
export async function Ask({ title = 'Prețuri și comenzi', text, about }: { title?: string; text?: string; about?: string }) {
  const c = await getGlobal<Contact>('contact')
  const q = [about ? `Produse din: ${about}` : 'Produse:', 'Denumire și cod:', 'Cantitate:', 'Firma și localitatea:', 'Telefonul dumneavoastră:'].join('\r\n')
  const mail = `mailto:${c.email}?subject=${encodeURIComponent('Cerere de ofertă' + (about ? `: ${about}` : ''))}&body=${encodeURIComponent(q)}`
  return (
    <section className="ask" id="oferta">
      <div className="wrap ask-row">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text ?? `Sunați la sediul central sau [reprezentantul din județul dumneavoastră](/contact#reprezentanti). Aveți deja cont? [Comandați online](${c.login}).`}</Md>
          </p>
        </div>
        <Buttons
          actions={[
            { label: `Sunați: ${c.phone}`, href: c.phoneHref },
            { label: 'Scrieți un e-mail', href: mail },
          ]}
        />
      </div>
    </section>
  )
}
