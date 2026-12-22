import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: phone, e-mail with the questions already written, or the form on the official site. */
export async function Offer({ title = 'Cereți o ofertă', text, material }: { title?: string; text?: string; material?: string }) {
  const c = await getGlobal<Contact>('contact')
  const q = [`Material: ${material ?? ''}`, 'Cantitate:', 'Locul livrării:', 'Telefonul dumneavoastră:'].join('\r\n')
  const mail = `mailto:${c.email}?subject=${encodeURIComponent('Cerere de ofertă' + (material ? `: ${material}` : ''))}&body=${encodeURIComponent(q)}`
  return (
    <section className="offer" id="oferta">
      <div className="wrap offer-row">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text ?? c.offer}</Md>
          </p>
        </div>
        <div>
          <Buttons
            actions={[
              { label: `Sunați: ${c.phone}`, href: c.phoneHref },
              { label: 'Scrieți un e-mail', href: mail },
            ]}
          />
          <p className="offer-form">
            <Md>{`Sau folosiți [formularul de contact](${c.form}) de pe site-ul oficial.`}</Md>
          </p>
        </div>
      </div>
    </section>
  )
}
