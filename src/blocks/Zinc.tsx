import React from 'react'
import { A, Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; text: string[]; items: { label: string; href: string; image: Media }[]; actions?: Action[] }

/** Home page: the second line of business. Text on the left, its four product groups as a square of photos. */
export const Zinc: React.FC<Props> = ({ title, text, items, actions }) => (
  <section className="band tone-pale">
    <div className="wrap zinc">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <ul>
        {items.map((i) => (
          <li key={i.href}>
            <A href={i.href}>
              <Picture media={i.image} />
              <strong>{joined(i.label)}</strong>
            </A>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
