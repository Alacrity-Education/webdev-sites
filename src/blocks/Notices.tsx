import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's announcements, newest first. */
export const Notices: React.FC<SectionProps & { items: { title: string; date: string; dateTime: string; href: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="notices">
      {items.map((i) => (
        <li key={i.title}>
          <time dateTime={i.dateTime}>{joined(i.date)}</time>
          <p>
            <A href={i.href}>{joined(i.title)}</A>
          </p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
