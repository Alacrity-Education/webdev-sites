import React from 'react'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps> = (section) => <Section {...section} />

type Card = { title: string; text?: string; lists?: { label: string; items: string[] }[]; action?: Action }

/** Two or three cards side by side, each with short labelled lists. */
export const Cards: React.FC<SectionProps & { cards: Card[]; missing?: string }> = ({ cards, missing, ...section }) => (
  <Section {...section}>
    <div className="cards">
      {cards.map((c) => (
        <div className="card stack" key={c.title}>
          <h3>{c.title}</h3>
          {c.text && (
            <p>
              <Md>{c.text}</Md>
            </p>
          )}
          {c.lists?.map((l) => (
            <div key={l.label}>
              <h4>{l.label}</h4>
              <ul className="dots">
                {l.items.map((i) => (
                  <li key={i}>
                    <Md>{i}</Md>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {c.action && <Buttons actions={[c.action]} outlined />}
        </div>
      ))}
    </div>
    {missing && <Missing>{missing}</Missing>}
  </Section>
)

type Fact = { label: string; text: string }

export const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((i) => (
      <div key={i.label}>
        <dt>{joined(i.label)}</dt>
        <dd>
          <Md>{i.text}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

export const Facts: React.FC<SectionProps & { items: Fact[]; missing?: string }> = ({ items, missing, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
    {missing && <Missing>{missing}</Missing>}
  </Section>
)

/** What the centre is, in its own words, beside short facts. */
export const About: React.FC<SectionProps & { items: Fact[]; badge: Media; badgeText: string }> = ({ items, badge, badgeText, title, text, ...section }) => (
  <Section {...section}>
    <div className="split">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <div className="badge">
          <Picture media={badge} sizes="11rem" />
          <p>{badgeText}</p>
        </div>
      </div>
      <FactList items={items} />
    </div>
  </Section>
)

/** A list of links, each with a line of explanation. */
export const Links: React.FC<SectionProps & { links: (Action & { text?: string })[] }> = ({ links, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <A href={l.href}>{joined(l.label)}</A>
          {l.text && <span>{joined(l.text)}</span>}
        </li>
      ))}
    </ul>
  </Section>
)

type Person = { name: string; role: string; lines?: string[] }

export const People: React.FC<SectionProps & { people: Person[] }> = ({ people, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {people.map((p) => (
        <li className="card" key={p.name + p.role}>
          <h3>{p.name}</h3>
          <p>{p.role}</p>
          {p.lines?.map((l) => (
            <p key={l}>
              <Md>{l}</Md>
            </p>
          ))}
        </li>
      ))}
    </ul>
  </Section>
)

/** Months down, years across. An empty cell is an amount that is not published yet. */
export const Budget: React.FC<SectionProps & { years: string[]; rows: [string, ...string[]][]; total: string[]; totalLabel: string; caption: string }> = ({ years, rows, total, totalLabel, caption, ...section }) => (
  <Section {...section}>
    <table className="budget">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Luna</th>
          {years.map((y) => (
            <th key={y} scope="col">
              {y}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr className="budget-total">
          <th scope="row">{totalLabel}</th>
          {total.map((t, i) => (
            <td key={i}>{t}</td>
          ))}
        </tr>
        {rows.map(([month, ...amounts]) => (
          <tr key={month}>
            <th scope="row">{month}</th>
            {amounts.map((a, i) => (
              <td key={i}>{a || <span className="none">nepublicat</span>}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)

export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <Missing>
      <Md>{text}</Md>
    </Missing>
  </Section>
)
