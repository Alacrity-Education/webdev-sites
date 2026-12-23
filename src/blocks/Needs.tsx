import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'

type Props = { title: string; items: { need: string; answer: string; links: Action[] }[] }

/** What a visitor may have to solve, each with the services that answer it. */
export const Needs: React.FC<Props> = ({ title, items }) => (
  <section className="band">
    <div className="wrap">
      <h2>{joined(title)}</h2>
      <ul className="needs">
        {items.map((i) => (
          <li key={i.need}>
            <h3>{joined(i.need)}</h3>
            <div>
              <p>
                <Md>{i.answer}</Md>
              </p>
              <p className="needs-links">
                {i.links.map((l) => (
                  <A href={l.href} key={l.href}>
                    {joined(l.label)}
                  </A>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
)
