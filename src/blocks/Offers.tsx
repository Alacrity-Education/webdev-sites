import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { getFirm } from '@/data/site'
import { T } from '@/i18n'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'
import { Paragraphs, Section, type SectionProps } from './Section'

type Offer = { label: string; href: string; text: string; links: Action[] }

/** The three services side by side, each with direct links to its parts. */
export const Offers: React.FC<SectionProps & { items: Offer[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="offers">
      {items.map((o) => (
        <li key={o.href}>
          <h3>
            <a href={o.href}>{o.label}</a>
          </h3>
          <p>{o.text}</p>
          <ul>
            {o.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
)

type Part = { id: string; title: string; text?: string[]; points?: string[] }

/** One service in full, with the phone number and the other services beside it. */
export const Detail: React.FC<SectionProps & { items: Part[]; others: Action[]; help: Action }> = async ({ lang, items, others, help }) => {
  const firm = await getFirm()
  const t = T[lang]
  return (
    <section className="band">
      <div className="wrap detail">
        <div>
          {items.map((p) => (
            <section id={p.id} key={p.id}>
              <h2>{p.title}</h2>
              <Paragraphs lang={lang}>{p.text}</Paragraphs>
              {p.points && (
                <ul className="points">
                  {p.points.map((x) => (
                    <li key={x}>
                      <Md lang={lang}>{x}</Md>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <aside>
          <h2>{t.ask}</h2>
          <p>
            <a className="big" href={tel(firm.phone)}>
              {firm.phone}
            </a>
            <br />
            <a href={`mailto:${firm.email}`}>{firm.email}</a>
          </p>
          <Buttons actions={[help]} lang={lang} />
          <nav aria-label={t.services}>
            <ul>
              {others.map((o) => (
                <li key={o.href}>
                  <a href={o.href}>{o.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </section>
  )
}
