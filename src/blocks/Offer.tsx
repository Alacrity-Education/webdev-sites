import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer. `subject` fills in the subject of the e-mail. */
export async function Offer({ title, text, subject, lang = 'ro' }: { title: string; text: string; subject: string; lang?: 'ro' | 'en' }) {
  const c = await getGlobal<Contact>('contact')
  const [call, write] = lang === 'en' ? ['Call', 'Send an e-mail'] : ['Sunați:', 'Scrieți un e-mail']
  return (
    <section className="offer-band" id="oferta">
      <div className="wrap offer">
        <h2>{title}</h2>
        <p>
          <Md>{text}</Md>
        </p>
        <Buttons
          actions={[
            { label: `${call} ${c.mobile.label}`, href: c.mobile.href },
            { label: `${call} ${c.phone.label}`, href: c.phone.href },
            { label: write!, href: `mailto:${c.email}?subject=${encodeURIComponent(subject)}` },
          ]}
        />
      </div>
    </section>
  )
}
