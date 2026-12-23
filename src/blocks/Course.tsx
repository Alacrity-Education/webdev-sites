import React from 'react'
import { A, Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { type Fact, FactList, Points } from './Lists'

type Part = { title: string; text?: string[]; items?: string[]; ordered?: boolean; after?: string }
type Doc = { label: string; href: string; note: string }

/** One programme: its description, with the short facts and the way to enrol beside it. */
export const Course: React.FC<{ facts: Fact[]; actions: Action[]; parts: Part[]; documents: Doc[] }> = ({ facts, actions, parts, documents }) => (
  <section className="band">
    <div className="wrap course">
      <aside aria-label="Pe scurt">
        <h2>Pe scurt</h2>
        <FactList facts={facts} />
        <Buttons actions={actions} />
      </aside>
      <div className="parts">
        {parts.map(({ title, text, items, ordered, after }) => (
          <section className="stack" key={title}>
            <h2>
              <Md>{title}</Md>
            </h2>
            {text?.map((p, i) => (
              <p key={i}>
                <Md>{p}</Md>
              </p>
            ))}
            {items && <Points items={items} ordered={ordered} />}
            {after && (
              <p>
                <Md>{after}</Md>
              </p>
            )}
          </section>
        ))}
        <section className="stack">
          <h2>Documente</h2>
          <ul className="documents">
            {documents.map((d) => (
              <li key={d.href}>
                <A href={d.href}>
                  <Md>{d.label}</Md>
                </A>
                <span>
                  <Md>{d.note}</Md>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  </section>
)
