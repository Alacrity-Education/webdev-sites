import React from 'react'
import { Drawing } from '@/components/Drawing'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { STRINGS } from '@/strings'
import type { Action, Lang, Room } from '@/types'

type Base = {
  lang: Lang
  title?: string
  id?: string
  intro?: string[]
  /** Small print under the content: source, date. */
  after?: string[]
  actions?: Action[]
  tone?: 'red'
}

const Section: React.FC<Base & { children?: React.ReactNode }> = ({ lang, title, id, intro, after, actions, tone, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs lang={lang} text={intro} />
        </div>
      )}
      {children}
      {after && (
        <div className="after">
          <Paragraphs lang={lang} text={after} />
        </div>
      )}
      <Buttons actions={actions} lang={lang} />
    </div>
  </section>
)

/** Text, then an optional list. A list of single words stands in one row on wide screens. */
export const Prose: React.FC<Base & { list?: string[] }> = ({ list, ...section }) => (
  <Section {...section}>
    {list && (
      <ul className={list.every((l) => l.length < 20) ? 'bullets bullets-short' : 'bullets'}>
        {list.map((l) => (
          <li key={l}>
            <Md lang={section.lang}>{l}</Md>
          </li>
        ))}
      </ul>
    )}
  </Section>
)

/** Pages as rooms of the house. The number of cards sets the columns. */
export const Rooms: React.FC<Base & { items: { title: string; href: string; text: string; room: Room }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={`rooms rooms-${items.length}`}>
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href} lang={section.lang}>
            <Drawing room={i.room} />
            <span className="room-text">
              <h3>{i.title}</h3>
              <span>{joined(i.text)}</span>
            </span>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)

/** The languages: running text on red (home page) or an alphabetical list in columns. */
export const Languages: React.FC<Base & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={section.tone ? 'languages-run' : 'languages'}>
      {items.map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>
  </Section>
)

/** Titled texts side by side: kinds of interpreting, extra services, open jobs. */
export const Entries: React.FC<Base & { items: { title: string; text: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className={items.length === 4 ? 'entries entries-4' : 'entries'}>
      {items.map((i) => (
        <div key={i.title}>
          <h3>{joined(i.title)}</h3>
          <Paragraphs lang={section.lang} text={i.text} />
        </div>
      ))}
    </div>
  </Section>
)

/** Published figures and data: a label and its value. */
export const Facts: React.FC<Base & { items: { label: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label + i.text}>
          <dt>{joined(i.label)}</dt>
          <dd>
            <Md lang={section.lang}>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

export const Steps: React.FC<Base & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{joined(i.title)}</h3>
          <p>
            <Md lang={section.lang}>{i.text}</Md>
          </p>
        </li>
      ))}
    </ol>
  </Section>
)

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ title: string; text: string; lang: Lang }> = ({ title, text, lang }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>
        {STRINGS[lang].missing} {title}
      </strong>
      <p>
        <Md lang={lang}>{text}</Md>
      </p>
    </aside>
  </div>
)
