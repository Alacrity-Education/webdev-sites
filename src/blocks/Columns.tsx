import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'

/** Short texts side by side, each with one link. */
export const Columns: React.FC<{ items: { title: string; text: string; link: Action }[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap columns">
      {items.map((c) => (
        <section key={c.title}>
          <h2>{joined(c.title)}</h2>
          <p>{joined(c.text)}</p>
          <p>
            <A className="more" href={c.link.href}>
              {c.link.label}
            </A>
          </p>
        </section>
      ))}
    </div>
  </div>
)
