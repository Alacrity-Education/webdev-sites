import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** How to ask for an offer: the phone number, large, and the request page. */
export const Call: React.FC<{ title: string; phone: Action; text: string[]; actions?: Action[] }> = ({ title, phone, text, actions }) => (
  <section className="band tone-amber">
    <div className="wrap call-band">
      <div>
        <h2>{joined(title)}</h2>
        <p className="big-phone">
          <A href={phone.href}>{phone.label}</A>
        </p>
      </div>
      <div className="prose">
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
