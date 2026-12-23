import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="bullets">
    {items.map((x) => (
      <li key={x}>
        <Md>{x}</Md>
      </li>
    ))}
  </ul>
)

/** Paragraphs, then an optional list and buttons. */
export const Text: React.FC<
  SectionProps & { body?: string[]; list?: string[]; after?: string[]; actions?: Action[] }
> = ({ body, list, after, actions, ...section }) => (
  <Section {...section}>
    <div className="stack prose">
      <Paragraphs text={body} />
      {list && <Bullets items={list} />}
      <Paragraphs text={after} />
      <Buttons actions={actions} />
    </div>
  </Section>
)

/** Cards that lead to other pages. */
export const Cards: React.FC<
  SectionProps & { items: { title: string; text: string; href: string }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <A href={i.href}>{i.title}</A>
          </h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Groups of services, each with links. */
export const Groups: React.FC<
  SectionProps & {
    items: { title: string; text?: string; links: Action[] }[]
    actions?: Action[]
  }
> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <div className="groups">
      {items.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          {g.text && <p>{g.text}</p>}
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)

/** Works with their size on the left. */
export const Figures: React.FC<
  SectionProps & { items: { figure: string; text: string }[]; actions?: Action[] }
> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <dl className="figures">
      {items.map((i) => (
        <div key={i.figure}>
          <dt>{i.figure}</dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    <Buttons actions={actions} />
  </Section>
)

/** Titles on the left, text or a list on the right. */
export const Rows: React.FC<
  SectionProps & {
    items: { id?: string; title: string; text?: string[]; list?: string[]; actions?: Action[] }[]
  }
> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="rows">
      {items.map((i) => (
        <div id={i.id} key={i.title}>
          <h3>{i.title}</h3>
          <div className="stack">
            <Paragraphs text={i.text} />
            {i.list && <Bullets items={i.list} />}
            {i.actions && (
              <ul>
                {i.actions.map((a) => (
                  <li key={a.href}>
                    <A href={a.href}>{a.label}</A>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  </Section>
)

export const PhotoText: React.FC<
  SectionProps & { image: Media; body: string[]; list?: string[]; actions?: Action[] }
> = ({ image, body, list, actions, title, ...section }) => (
  <Section {...section}>
    <div className="photo-text">
      <Photo media={image} />
      <div className="stack">
        {title && <h2>{title}</h2>}
        <Paragraphs text={body} />
        {list && <Bullets items={list} />}
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { rows: [string, string][] }> = ({
  rows,
  ...section
}) => (
  <Section {...section}>
    <dl className="facts">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>
            <Md>{v}</Md>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
)

export const Names: React.FC<
  SectionProps & { groups: { title: string; items: string[] }[] }
> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="names">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul>
            {g.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)

type Doc = { doc: string; form?: string; when?: string }

/** The documents a job needs, with the form each has to be in. */
export const Documents: React.FC<
  SectionProps & { note?: string; lists: { id: string; title: string; docs: Doc[]; note?: string }[] }
> = ({ note, lists, ...section }) => (
  <Section {...section}>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    {lists.length > 2 && (
      <ul className="jump">
        {lists.map((l) => (
          <li key={l.id}>
            <a href={`#${l.id}`}>{l.title}</a>
          </li>
        ))}
      </ul>
    )}
    {lists.map((l) => (
      <div className="docs" id={l.id} key={l.id}>
        <h3>{l.title}</h3>
        <ol>
          {l.docs.map((d) => (
            <li key={d.doc}>
              <span className="docs-name">
                {d.doc}
                {d.when && <span className="docs-when">{d.when}</span>}
              </span>
              {d.form && <span className="docs-form">{d.form}</span>}
            </li>
          ))}
        </ol>
        {l.note && (
          <p>
            <Md>{l.note}</Md>
          </p>
        )}
      </div>
    ))}
  </Section>
)
