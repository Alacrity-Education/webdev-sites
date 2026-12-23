import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to order: phone, or an e-mail with the questions already written. */
export async function Offer({ title, text, subject, ask }: { title: string; text: string; subject: string; ask: string[] }) {
  const c = await getGlobal<Contact>('contact')
  const mail = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent([...ask, 'Telefon:'].join('\r\n'))}`
  return (
    <section className="offer" id="oferta">
      <div className="wrap offer-row">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <div>
          <Buttons
            actions={[
              { label: `Sunați: ${c.phone}`, href: c.phoneHref },
              { label: 'Scrieți un e-mail', href: mail },
            ]}
          />
          <p className="offer-more">
            <Md>{`Al doilea telefon: [${c.phone2}](${c.phone2Href})`}</Md>
          </p>
        </div>
      </div>
    </section>
  )
}
