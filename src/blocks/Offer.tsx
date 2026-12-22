import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer. `subject` fills in the subject of the e-mail. */
export async function Offer({ title, text, subject }: { title: string; text: string; subject: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band" id="oferta">
      <div className="wrap stack offer">
        <h2>{title}</h2>
        <p>
          <Md>{text}</Md>
        </p>
        <Buttons
          actions={[
            { label: `Sunați: ${c.phones[0]!.label}`, href: c.phones[0]!.href },
            { label: `Sunați: ${c.phones[1]!.label}`, href: c.phones[1]!.href },
            { label: 'Scrieți un e-mail', href: `mailto:${c.email}?subject=${encodeURIComponent(subject)}` },
          ]}
        />
      </div>
    </section>
  )
}
