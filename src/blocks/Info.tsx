import React from 'react'
import { A, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Part = { id?: string; title?: string; text?: string[]; list?: string[]; after?: string[]; todo?: string }

/** Something the company still has to supply. */
export const Todo: React.FC<{ children: string }> = ({ children }) => (
  <p className="todo">
    <strong>De completat:</strong> <Md>{children}</Md>
  </p>
)

/** A page of text, with links to the other pages of its group. */
export const Article: React.FC<{ parts: Part[]; source: string; aside: { title: string; links: Action[] } }> = ({ parts, source, aside }) => (
  <Section>
    <div className="article">
      <div className="article-text">
        {parts.map((p, i) => (
          <div className="stack" id={p.id} key={p.title ?? i}>
            {p.title && <h2>{p.title}</h2>}
            <Paragraphs text={p.text} />
            {p.list && (
              <ul className="ticks">
                {p.list.map((l, n) => (
                  <li key={n}>
                    <Md>{l}</Md>
                  </li>
                ))}
              </ul>
            )}
            <Paragraphs text={p.after} />
            {p.todo && <Todo>{p.todo}</Todo>}
          </div>
        ))}
        <p className="source">
          <Md>{source}</Md>
        </p>
      </div>
      <nav aria-label={aside.title} className="aside">
        <h2>{aside.title}</h2>
        <ul>
          {aside.links.map((l) => (
            <li key={l.href}>
              <A href={l.href}>{l.label}</A>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; text: string; href?: string }[]; todo?: string }> = ({ items, todo, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.href ? <A href={i.href}>{i.label}</A> : i.label}</dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    {todo && <Todo>{todo}</Todo>}
  </Section>
)

export const Note: React.FC<{ text: string; todo?: boolean }> = ({ text, todo }) => (
  <div className="wrap note">{todo ? <Todo>{text}</Todo> : <p><Md>{text}</Md></p>}</div>
)
