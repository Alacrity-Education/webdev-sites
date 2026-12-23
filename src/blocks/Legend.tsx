import React from 'react'
import { A, joined } from '@/components/Md'

/** The numbers in the hall drawing, each a link to its group of products. */
export const Legend: React.FC<{ title: string; items: { label: string; text: string; href: string }[] }> = ({ title, items }) => (
  <section className="legend">
    <div className="wrap">
      <h2 className="sr">{title}</h2>
      <ol>
        {items.map((i, n) => (
          <li key={i.href}>
            <span aria-hidden="true" className="num">
              {n + 1}
            </span>
            <h3>
              <A href={i.href}>{joined(i.label)}</A>
            </h3>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
