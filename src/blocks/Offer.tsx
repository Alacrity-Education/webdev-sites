import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

const ASK = {
  agregate: { subject: 'Comandă de agregate', lines: ['Produs și sort:', 'Cantitate:', 'Locul livrării:', 'Telefonul dumneavoastră:'] },
  transport: { subject: 'Cerere de transport', lines: ['Marfa:', 'Cantitate:', 'De unde pleacă:', 'Unde ajunge:', 'Telefonul dumneavoastră:'] },
}

/** How to order: phone, or an e-mail with the questions already written. */
export async function Offer({ title, text, kind = 'agregate' }: { title: string; text?: string; kind?: keyof typeof ASK }) {
  const c = await getGlobal<Contact>('contact')
  const { subject, lines } = ASK[kind]
  const mail = `mailto:${c.orders}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`
  return (
    <section className="offer" id="comanda">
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
            { label: 'Scrieți un e-mail', href: mail },
          ]}
        />
      </div>
    </section>
  )
}
