import Link from 'next/link'
import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Rows, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps> = (section) => <Section {...section} />

export const List: React.FC<SectionProps & { items: string[]; short?: boolean }> = ({ items, short, ...section }) => (
  <Section {...section}>
    <Rows items={items} short={short} />
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

/** A section with its list on the left and one card beside it. */
export const Aside: React.FC<SectionProps & { items: string[]; card: { title: string; text: string[]; actions?: Action[] } }> = ({
  id,
  tone,
  title,
  text,
  items,
  actions,
  card,
}) => (
  <Section id={id} tone={tone}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <Rows items={items} />
        <Buttons actions={actions} />
      </div>
      <div className="card stack">
        <h3>{card.title}</h3>
        <Paragraphs text={card.text} />
        <Buttons actions={card.actions} />
      </div>
    </div>
  </Section>
)

/** Short links to services: name, one line, the whole row leads there. */
export const Links: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {items.map((i) => (
        <li key={i.title}>
          <h3>
            <Link href={i.href}>{i.title}</Link>
          </h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)

type Service = { id: string; title: string; text?: string; items?: string[]; link?: Action }

/** Services one under the other: name on the left, what it covers on the right. */
export const Services: React.FC<SectionProps & { items: Service[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="services">
      {items.map((s) => (
        <section id={s.id} key={s.id}>
          <h2>{s.title}</h2>
          <div className="stack">
            <Paragraphs text={s.text ? [s.text] : undefined} />
            {s.items && <Rows items={s.items} />}
            {s.link && (
              <p>
                <A href={s.link.href}>{s.link.label}</A>
              </p>
            )}
          </div>
        </section>
      ))}
    </div>
  </Section>
)

/** Something the clinic still has to supply. */
export const Placeholder: React.FC<{ id?: string; text: string }> = ({ id, text }) => (
  <Section id={id}>
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{text}</Md>
    </p>
  </Section>
)
