import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** How to ask for an offer: both phone numbers, large, with the e-mail and the address beside them. */
export const Call: React.FC<{ title: string; phones: Action[]; text: string[]; note?: string }> = ({ title, phones, text, note }) => (
  <section className="band tone-blue">
    <div className="wrap call-band">
      <div>
        <h2>{joined(title)}</h2>
        <p className="big-phone">
          {phones.map((p) => (
            <A href={p.href} key={p.href}>
              {joined(p.label)}
            </A>
          ))}
        </p>
      </div>
      <div className="call-text">
        <Paragraphs text={text} />
        {note && <p className="call-note">{joined(note)}</p>}
      </div>
    </div>
  </section>
)
