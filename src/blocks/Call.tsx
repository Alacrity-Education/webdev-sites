import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Props = { title: string; phone: Action; text: string[]; actions?: Action[] }

/** How to ask for an offer: the phone number, large, and the e-mail address. */
export const Call: React.FC<Props> = ({ title, phone, text, actions }) => (
  <section className="band">
    <div className="wrap split">
      <div className="stack-s">
        <h2>{joined(title)}</h2>
        <p className="big-phone">
          <A href={phone.href}>{joined(phone.label)}</A>
        </p>
      </div>
      <div className="stack-s">
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
