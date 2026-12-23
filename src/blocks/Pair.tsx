import React from 'react'
import { A, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Half = { title: string; text: string; items: string[]; link: Action }

/** The two trades of the company side by side, each with its list. */
export const Pair: React.FC<SectionProps & { halves: Half[] }> = ({ halves, ...section }) => (
  <Section {...section}>
    <div className="pair">
      {halves.map((h) => (
        <div key={h.title}>
          <h3>{joined(h.title)}</h3>
          <p>
            <Md>{h.text}</Md>
          </p>
          <ul className="rules">
            {h.items.map((i) => (
              <li key={i}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
          <p className="more">
            <A href={h.link.href}>{joined(h.link.label)}</A>
          </p>
        </div>
      ))}
    </div>
  </Section>
)
