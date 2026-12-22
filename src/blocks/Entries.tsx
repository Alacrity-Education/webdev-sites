import React from 'react'
import type { Action } from '@/types'
import { A, Buttons, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { date: string; title: string; href?: string; text?: string; links?: Action[] }

/** Dated rows: assemblies and elections. */
export const Entries: React.FC<SectionProps & { items: Item[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ol className="entries">
      {items.map((i) => (
        <li key={i.date + i.title}>
          <span className="entry-date">{i.date}</span>
          <div>
            <h3>{i.href ? <A href={i.href}>{joined(i.title)}</A> : joined(i.title)}</h3>
            {i.text && (
              <p>
                <Md>{i.text}</Md>
              </p>
            )}
            {i.links && (
              <ul className="entry-links">
                {i.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
