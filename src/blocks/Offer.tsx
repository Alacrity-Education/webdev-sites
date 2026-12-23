import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: phone, e-mail with the questions already written, or the form on the company's site. */
export async function Offer({ material, phone, phoneHref }: { material?: string; phone?: string; phoneHref?: string }) {
  const c = await getGlobal<Contact>('contact')
  const q = [`Produs: ${material ?? ''}`, 'Cantitate:', 'Localitatea:', 'Telefonul dumneavoastră:'].join('\r\n')
  const mail = `mailto:${c.emails[0]}?subject=${encodeURIComponent('Cerere de ofertă' + (material ? `: ${material}` : ''))}&body=${encodeURIComponent(q)}`
  return (
    <section className="offer" id="oferta">
      <div className="wrap offer-row">
        <div className="prose">
          <h2>Cereți o ofertă</h2>
          <p>{joined('Spuneți-ne produsul, cantitatea și localitatea. Vă ajutăm și cu sfaturi, dacă nu știți ce material vi se potrivește.')}</p>
        </div>
        <div>
          <Buttons
            actions={[
              { label: `Sunați: ${phone ?? c.phone}`, href: phoneHref ?? c.phoneHref },
              { label: 'Scrieți un e-mail', href: mail },
            ]}
          />
          <p className="offer-form">
            <Md>{`Sau folosiți [formularul de contact](${c.form}).`}</Md>
          </p>
        </div>
      </div>
    </section>
  )
}
