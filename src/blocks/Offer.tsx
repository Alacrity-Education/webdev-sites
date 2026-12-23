import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'

/** How to ask for an offer: the two phones, or an e-mail that already lists what to fill in. */
export async function Offer({ title, id, text, subject, fields }: { title: string; id?: string; text: string[]; subject: string; fields: string[] }) {
  const c = await getGlobal<Company>('company')
  const body = ['Bună ziua,', '', 'Aș dori o ofertă pentru:', '', ...fields.map((f) => `${f}: `), '', 'Numele și telefonul meu: '].join('\r\n')
  return (
    <section className="band offer" id={id}>
      <div className="wrap">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons
          actions={[
            ...c.phones,
            { label: 'Scrieți un e-mail', href: `mailto:${c.emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` },
          ]}
        />
      </div>
    </section>
  )
}
