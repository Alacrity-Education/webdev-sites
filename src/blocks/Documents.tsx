import Link from 'next/link'
import React from 'react'
import { joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Home: who makes the request; each choice opens its own list. */
export const Choices: React.FC<SectionProps & { items: Action[] }> = ({ items, ...section }) => (
  <Section {...section} beside>
    <ul className="choices">
      {items.map((c) => (
        <li key={c.href}>
          <Link href={c.href}>
            {c.label}
            <svg aria-hidden="true" height="20" viewBox="0 0 20 20" width="20">
              <path d="M4 10h11M10.500 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  </Section>
)

/** One list of documents, with empty boxes to tick on paper. */
export const Checklist: React.FC<{ id: string; title: string; items: string[] }> = ({ id, title, items }) => (
  <section className="band" id={id}>
    <div className="wrap group">
      <h2>{joined(title)}</h2>
      <ul className="checklist">
        {items.map((t) => (
          <li key={t}>{joined(t)}</li>
        ))}
      </ul>
    </div>
  </section>
)

export const Notice: React.FC<{ text: string }> = ({ text }) => (
  <div className="notice">
    <p className="wrap">
      <Md>{text}</Md>
    </p>
  </div>
)
