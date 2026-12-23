import React from 'react'
import { A, joined, Md } from '@/components/Md'

type Props = { title: string; intro?: string; items: { label: string; text: string; href: string }[]; more?: string }

/** Three services side by side, each leading to its section. */
export const Columns: React.FC<Props> = ({ title, intro, items, more }) => (
  <section className="band">
    <div className="wrap">
      <h2>{joined(title)}</h2>
      {intro && <p className="intro">{joined(intro)}</p>}
      <ul className="columns">
        {items.map((i) => (
          <li key={i.href}>
            <h3>
              <A href={i.href}>{joined(i.label)}</A>
            </h3>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ul>
      {more && (
        <p className="more">
          <Md>{more}</Md>
        </p>
      )}
    </div>
  </section>
)
