import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

/** The call for a repair: one dark band with the number in large figures. */
export const Workshop: React.FC<{ title: string; id?: string; text: string[]; phone: Action; note?: string }> = ({ title, id, text, phone, note }) => (
  <section className="workshop" id={id}>
    <div className="wrap workshop-row">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <p className="big-phone">
        <a href={phone.href}>{phone.label}</a>
        {note && <span>{joined(note)}</span>}
      </p>
    </div>
  </section>
)
