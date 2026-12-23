import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { MAIL, PHONES } from '@/utilities/siteMetadata'

/** How to ask for an offer: phone, or an e-mail that already lists what to fill in. */
export const Offer: React.FC<{ title: string; id?: string; text: string[]; subject: string; fields: string[]; note?: string }> = ({ title, id, text, subject, fields, note }) => {
  const body = ['Bună ziua,', '', 'Doresc o ofertă pentru:', '', ...fields.map((f) => `${f}: `), '', 'Firma și telefonul meu: '].join('\r\n')
  return (
    <section className="band offer" id={id}>
      <div className="wrap offer-grid">
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          <Buttons
            actions={[
              { label: 'Scrieți un e-mail', href: `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` },
              { label: `Sunați: ${PHONES[0].text}`, href: PHONES[0].href },
            ]}
          />
          {note && (
            <p className="offer-note">
              <Md>{note}</Md>
            </p>
          )}
        </div>
        <div className="offer-list">
          <h3>Ce este util să ne spuneți</h3>
          <ul>
            {fields.map((f) => (
              <li key={f}>{joined(f)}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
