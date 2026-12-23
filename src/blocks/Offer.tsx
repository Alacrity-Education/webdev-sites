import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Props = { title: string; id?: string; text?: string[]; phones: Action[]; mail: string; lists?: { title: string; items: string[] }[]; actions?: Action[] }

/** Telephone numbers and e-mail on the dark band; on the home page also what to have at hand. */
export const Offer: React.FC<Props> = ({ title, id, text, phones, mail, lists, actions }) => (
  <section className="offer" id={id}>
    <div className={lists ? 'wrap offer-grid' : 'wrap offer-short'}>
      <div className="offer-call">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <ul className="phones">
          {phones.map((p) => (
            <li key={p.href}>
              <a href={p.href}>{p.label}</a>
            </li>
          ))}
        </ul>
        <p className="offer-mail">
          <Md>{mail}</Md>
        </p>
        <Buttons actions={actions} />
      </div>
      {lists?.map((l) => (
        <div className="offer-list" key={l.title}>
          <h3>{joined(l.title)}</h3>
          <ul className="bullets">
            {l.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
)
