import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The departments: a row for each, name on the left, what it does on the right. The whole row is the link. */
export const Doors: React.FC<SectionProps & { items: (Action & { text: string })[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="doors">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>
            <strong>{i.label}</strong>
            <span>{joined(i.text)}</span>
            <svg aria-hidden="true" height="20" viewBox="0 0 20 20" width="20">
              <path d="M3 10h13M10 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.500" />
            </svg>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

export const Links: React.FC<SectionProps & { items: Action[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </Section>
)
