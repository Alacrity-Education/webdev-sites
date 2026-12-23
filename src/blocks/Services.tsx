import Link from 'next/link'
import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Service = { id?: string; title: string; href?: string; text?: string; list?: string[] }

/** One kind of work per ruled row: its name, then a line of text or the full list of operations. */
export const Services: React.FC<SectionProps & { items: Service[]; actions?: Action[] }> = ({ items, actions, lang: _, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li id={s.id} key={s.title}>
          <h3>{s.href ? <Link href={s.href}>{joined(s.title)}</Link> : joined(s.title)}</h3>
          <div>
            {s.text && <p>{joined(s.text)}</p>}
            {s.list && (
              <ul className="ticks">
                {s.list.map((l) => (
                  <li key={l}>{joined(l)}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
