import React from 'react'
import { A, Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Suppliers: React.FC<SectionProps & { text: string[]; items: { name: string; text: string; href?: string }[]; action?: Action }> = ({
  text,
  items,
  action,
  ...section
}) => (
  <Section {...section} intro={text}>
    <ul className="suppliers">
      {items.map((s) => (
        <li key={s.name}>
          <h3>{s.href ? <A href={s.href}>{s.name}</A> : s.name}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ul>
    <Buttons actions={action && [action]} />
  </Section>
)
