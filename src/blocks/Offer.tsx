import React from 'react'
import { Buttons } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { offerMail } from '@/utilities/mail'

/** How to ask for an offer: phone, or an e-mail with the questions already written. */
export async function Offer({ material }: { material?: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="offer" id="oferta">
      <div className="wrap offer-row">
        <div>
          <h2>Cereți o ofertă</h2>
          <p>Spuneți-ne ce material căutați și în ce cantitate.</p>
        </div>
        <Buttons
          actions={[
            { label: `Sunați: ${c.phone}`, href: c.phoneHref },
            { label: 'Scrieți un e-mail', href: offerMail(c, material) },
          ]}
        />
      </div>
    </section>
  )
}
