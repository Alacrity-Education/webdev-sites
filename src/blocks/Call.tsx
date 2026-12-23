import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Props = { title: string; text: string[]; phones: string[]; actions?: Action[] }

/** How to ask for an offer: a red band with the phone numbers, large. */
export const Call: React.FC<Props> = ({ title, text, phones, actions }) => (
  <section className="band tone-red">
    <div className="wrap call-band">
      <div className="stack-s">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
      </div>
      <div className="stack-s">
        <ul className="big-phone">
          {phones.map((p) => (
            <li key={p}>
              <Md>{p}</Md>
            </li>
          ))}
        </ul>
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
