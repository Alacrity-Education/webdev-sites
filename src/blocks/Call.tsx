import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Props = { title: string; phones: Action[]; text: string[]; actions?: Action[] }

/** How to ask for an offer: the phone numbers, large, and whom to write to. */
export const Call: React.FC<Props> = ({ title, phones, text, actions }) => (
  <section className="band tone-pale">
    <div className="wrap split">
      <div className="stack-s">
        <h2>{joined(title)}</h2>
        {phones.map((p) => (
          <p className="big-phone" key={p.href}>
            <A href={p.href}>{p.label}</A>
          </p>
        ))}
      </div>
      <div className="stack-s">
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
