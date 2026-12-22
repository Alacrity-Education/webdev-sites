import Link from 'next/link'
import React from 'react'
import { Missing, Section, type SectionProps } from './Section'

const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="dots">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
)

type Row = { id?: string; title?: string; items?: string[]; parts?: { title: string; items: string[] }[]; missing?: string }

/** The clinic's list, one row for each of its headings: heading on the left, services on the right. A row without a title is the section's only list. */
export const Services: React.FC<SectionProps & { rows: Row[] }> = ({ rows, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  const Part = section.title ? 'h4' : 'h3'
  return (
    <Section {...section}>
      <div className="services">
        {rows.map((r) => (
          <div className={r.title ? 'service' : 'service service-plain'} id={r.id} key={r.title ?? 'list'}>
            {r.title && <H>{r.title}</H>}
            <div className={!r.title || r.missing ? undefined : 'service-items'}>
              {r.items && <List items={r.items} />}
              {r.parts?.map((p) => (
                <div className="part" key={p.title}>
                  <Part>{p.title}</Part>
                  <List items={p.items} />
                </div>
              ))}
              {r.missing && <Missing>{r.missing}</Missing>}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/** Front page: every group of medical services, each a link to its place on the page. */
export const Directory: React.FC<SectionProps & { items: { label: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="directory">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href}>
            <strong>{i.label}</strong>
            <span>{i.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  </Section>
)
