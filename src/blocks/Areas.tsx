import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Drawing, type DrawingName } from '@/components/Drawing'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Area = { title: string; drawing: DrawingName; text: string; link: Action }

/** The fields of work: small drawing, text, link. */
export const Areas: React.FC<SectionProps & { items: Area[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="areas">
      {items.map((a) => (
        <li key={a.title}>
          <Drawing name={a.drawing} />
          <div className="stack-xs">
            <h3>{joined(a.title)}</h3>
            <p>
              <Md>{a.text}</Md>
            </p>
            <p className="more">
              <A href={a.link.href}>{a.link.label}</A>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
