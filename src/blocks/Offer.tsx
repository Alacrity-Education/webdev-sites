import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'

/** How to ask for an offer: phone and e-mail on the dark plate. */
export const Offer: React.FC<{ title: string; id?: string; text: string[] }> = async ({ title, id, text }) => {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="offer" id={id}>
      <div className="wrap offer-row">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <div className="offer-ways">
          <p>
            <a className="big" href={c.phone.href}>
              {c.phone.label}
            </a>
          </p>
          {c.emails.map((e) => (
            <p key={e}>
              <a href={`mailto:${e}`}>{e}</a>
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
