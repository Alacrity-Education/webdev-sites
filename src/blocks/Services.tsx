import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import type { SectionProps } from './Section'

type Item = { title: string; text?: string }

/** What the company does: heading beside a list with one line each. */
export const Services: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ title, id, intro, tone, items, actions }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap beside">
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        {intro?.map((p) => (
          <p key={p}>
            <Md>{p}</Md>
          </p>
        ))}
        <Buttons actions={actions} />
      </div>
      <ul className="services">
        {items.map((s) => (
          <li key={s.title}>
            <h3>{joined(s.title)}</h3>
            {s.text && (
              <p>
                <Md>{s.text}</Md>
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
)
