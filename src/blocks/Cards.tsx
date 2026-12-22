import Link from 'next/link'
import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Cards that lead to a page; the whole card is the link. */
export const Cards: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((t) => (
        <li className="card" key={t.href}>
          <h3>
            <Link href={t.href}>{t.title}</Link>
          </h3>
          <p>{joined(t.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Certificates: what each document says and a link to it on the official website. */
export const Documents: React.FC<SectionProps & { items: { title: string; facts: { label: string; text: string }[]; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((d) => (
        <li key={d.title}>
          <div className="stack">
            <h2>{d.title}</h2>
            <p>
              <A href={d.href}>
                Documentul pe site-ul{'\u00a0'}oficial<span className="sr">: {d.title}</span>
              </A>
            </p>
          </div>
          <dl className="facts">
            {d.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  </Section>
)
