import React from 'react'
import { A, joined, Md } from '@/components/Md'

type Props = { title: string; items: { label: string; text: string; href: string }[]; more: string }

/** The main services on the front page, each leading to its section. */
export const Offerings: React.FC<Props> = ({ title, items, more }) => (
  <section className="band">
    <div className="wrap">
      <h2>{joined(title)}</h2>
      <ul className="offerings">
        {items.map((i) => (
          <li key={i.href}>
            <h3>
              <A href={i.href}>{joined(i.label)}</A>
            </h3>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ul>
      <p className="more">
        <Md>{more}</Md>
      </p>
    </div>
  </section>
)
