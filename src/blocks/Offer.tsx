import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact, Dept } from '@/types'
import { offerMail } from '@/utilities/models'

/** How to ask for an offer from the department that sells the product of the page. */
export async function Offer({ dept, product, title = 'Cereți o ofertă', text }: { dept: Dept; product?: string; title?: string; text?: string }) {
  const d = (await getGlobal<Contact>('contact')).departments[dept]
  return (
    <section className="offer">
      <div className="wrap offer-row">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text ?? 'Spuneți-ne modelul sau codul, cantitatea și locul livrării. Sunați înainte pentru stoc, preț și termen.'}</Md>
          </p>
        </div>
        <Buttons
          actions={[
            { label: `Sunați: ${d.phone}`, href: d.phoneHref },
            { label: 'Scrieți un e-mail', href: offerMail(d.emails[0]!, product) },
          ]}
        />
      </div>
    </section>
  )
}
