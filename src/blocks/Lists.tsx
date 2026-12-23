import React from 'react'
import { getGlobal } from '@/data/site'
import { A, Buttons, joined } from '@/components/Md'
import type { Action, Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** Front page: the company's five groups of services, each leading to its full list. */
export const Services: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <A href={i.href}>{i.title}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** The full lists of services, group by group. */
export const Groups: React.FC<{ items: { id: string; title: string; items: string[] }[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap groups">
      {items.map((g) => (
        <section id={g.id} key={g.id}>
          <h2>{g.title}</h2>
          <ul data-long={g.items.length > 10 || undefined}>
            {g.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </div>
)

/** Kinds of works, marked with the notched band of the logo. */
export const Kinds: React.FC<SectionProps & { items: string[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="kinds">
      {items.map((i) => (
        <li key={i}>{joined(i)}</li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

/** How to ask for an offer: both phone numbers and the e-mail address. */
export async function Offer({ title, text }: { title: string; text: string }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="offer" id="oferta">
      <div className="wrap offer-row">
        <div className="prose">
          <h2>{title}</h2>
          <p>{joined(text)}</p>
        </div>
        <p className="offer-contact">
          {[...c.phones, c.email].map((l) => (
            <a href={l.href} key={l.href}>
              {l.label}
            </a>
          ))}
        </p>
      </div>
    </section>
  )
}
