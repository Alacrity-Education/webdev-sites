import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { word } from '@/i18n'
import type { Action, Fact, Lang } from '@/types'
import { Section, type SectionProps } from './Section'

export const Bullets: React.FC<{ list: string[] }> = ({ list }) => (
  <ul className="bullets">
    {list.map((l) => (
      <li key={l}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)

/** Heading beside the text: paragraphs, an optional list, closing text. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }> = ({ text, list, after, actions, ...section }) => (
  <Section {...section} side>
    <div className="prose">
      <Paragraphs text={text} />
      {list && <Bullets list={list} />}
      <Paragraphs text={after} />
      <Buttons actions={actions} />
    </div>
  </Section>
)

/** Labels and values. A value with several lines (\n) shows one per line. */
export const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{joined(f.label)}</dt>
        <dd>
          {f.value.split('\n').map((line) => (
            <span key={line}>
              <Md>{line}</Md>
            </span>
          ))}
        </dd>
      </div>
    ))}
  </dl>
)

export const Facts: React.FC<SectionProps & { items: Fact[] }> = ({ items, ...section }) => (
  <Section {...section} side>
    <FactList items={items} />
  </Section>
)

export const Columns: React.FC<SectionProps & { items: { title: string; list: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((i) => (
        <div key={i.title}>
          <h3>{i.title}</h3>
          <Bullets list={i.list} />
        </div>
      ))}
    </div>
  </Section>
)

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const PlaceholderBlock: React.FC<{ lang: Lang; title: string; text: string }> = ({ lang, title, text }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>
        {word(lang, 'todo')}: {title}
      </strong>
      <p>{joined(text)}</p>
    </aside>
  </div>
)

export const Quote: React.FC<{ quote: string; by: string; children?: React.ReactNode }> = ({ quote, by, children }) => (
  <figure className="quote">
    <blockquote>{joined(quote)}</blockquote>
    <figcaption>{joined(by)}</figcaption>
    {children}
  </figure>
)

export const QuoteBlock: React.FC<{ quote: string; by: string }> = (props) => (
  <section className="band tone-pale">
    <div className="wrap">
      <Quote {...props} />
    </div>
  </section>
)
