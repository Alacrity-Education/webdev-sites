import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Notice = { iso?: string; date: string; title: string; href: string; file: string }

/** Dated public notices, newest first, each leading to the document on the company's site. */
export const Notices: React.FC<SectionProps & { items: Notice[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="notices">
      {items.map((n) => (
        <li key={n.href}>
          <p className="date">{n.iso ? <time dateTime={n.iso}>{joined(n.date)}</time> : joined(n.date)}</p>
          <p>
            <A href={n.href}>{joined(n.title)}</A> <span className="fine">{joined(n.file)}</span>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
