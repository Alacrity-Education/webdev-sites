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
  SectionProps & {
    image: Media
    body?: string[]
    links?: { title: string; text: string; href: string }[]
    actions?: Action[]
  }
> = ({ image, body, links, actions, title, ...section }) => (
  <Section {...section}>
    <div className="photo-text">
      <Photo media={image} />
      <div className="stack">
        {title && <h2>{title}</h2>}
        <Paragraphs text={body} />
        {links && (
          <ul className="link-list">
            {links.map((l) => (
              <li key={l.href}>
                <h3>
                  <A href={l.href}>{l.title}</A>
                </h3>
                <p>{l.text}</p>
              </li>
            ))}
          </ul>
        )}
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

/** Tests of the laboratory, each with its photo. */
export const Tests: React.FC<
  SectionProps & { items: { title: string; text: string; image: Media }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="tests">
      {items.map((i) => (
        <li key={i.image.id}>
          <Photo media={i.image} />
          <h3>{i.title}</h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Program modules: the name is always visible, the functions open on request. */
export const Modules: React.FC<
  SectionProps & { groups: { title: string; items: { title: string; text?: string; list: string[] }[] }[] }
> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <div className="modules" key={g.title}>
        <h3>{g.title}</h3>
        <div>
          {g.items.map((i) => (
            <details key={i.title}>
              <summary>{i.title}</summary>
              <div className="stack">
                {i.text && <p>{i.text}</p>}
                <Bullets items={i.list} />
              </div>
            </details>
          ))}
        </div>
      </div>
    ))}
  </Section>
)
