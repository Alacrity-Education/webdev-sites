import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** How to ask for an offer: by phone, or with the form on the company's own site. */
export async function Offer({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band offer" id="oferta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <Buttons
          actions={[
            { label: `Sunați: ${c.phone.label}`, href: c.phone.href },
            { label: 'Formularul de contact', href: `${OFFICIAL_URL}contact.html` },
          ]}
        />
      </div>
    </section>
  )
}
