import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer. `subject` fills in the subject of the e-mail. */
export async function Offer({ title, text, subject }: { title: string; text: string; subject: string }) {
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
            { label: 'Scrieți un e-mail', href: `mailto:${c.email}?subject=${encodeURIComponent(subject)}` },
          ]}
        />
      </div>
    </section>
  )
}
