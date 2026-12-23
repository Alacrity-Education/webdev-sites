import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'

type Props = { title: string; places: { art: 'casa' | 'bloc' | 'masina' | 'taxi'; title: string; links: Action[] }[]; more: string }

/** The first screen: a street with everything the company fits, and under each drawing the products for it. */
export const Street: React.FC<Props> = ({ title, places, more }) => (
  <section className="street">
    <div aria-hidden="true" className="street-art">
      <div className="wrap">
        {places.map((p) => (
          <svg key={p.art} viewBox="0 0 320 230">
            <use href={`/strada.svg#${p.art}`} />
          </svg>
        ))}
      </div>
    </div>
    <div className="wrap">
      <h2 className="sr">{title}</h2>
      <ul className="places">
        {places.map((p) => (
          <li key={p.art}>
            <h3>{p.title}</h3>
            <ul>
              {p.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{joined(l.label)}</A>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="more">
        <Md>{more}</Md>
      </p>
    </div>
  </section>
)
