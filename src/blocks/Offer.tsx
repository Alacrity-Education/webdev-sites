import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'

const MAIL = 'picoral@picoral.ro'

/** How to ask for an offer: phone, or an e-mail that already lists what to fill in. */
export const Offer: React.FC<{ title: string; id?: string; text: string[]; subject: string; fields: string[] }> = ({ title, id, text, subject, fields }) => {
  const body = ['Bună ziua,', '', 'Aș dori o ofertă pentru:', '', ...fields.map((f) => `${f}: `), '', 'Firma și telefonul meu: '].join('\r\n')
  return (
    <section className="band offer" id={id}>
      <div className="wrap">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons
          actions={[
            { label: 'Scrie un e-mail', href: `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` },
            { label: 'Sună: 0334 405 816', href: 'tel:+40334405816' },
          ]}
        />
      </div>
    </section>
  )
}
