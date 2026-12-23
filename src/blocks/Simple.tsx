import React from 'react'
import { FieldDrawing } from '@/components/FieldDrawing'
import { A, Buttons } from '@/components/Link'
import { getMedia, getProjects, projectHref } from '@/data/site'
import { FIELDS, UI } from '@/i18n'
import type { Action, Field, Lang, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="bullets">
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
)

type Row = {
  id?: string
  title: string
  text?: string[]
  list?: string[]
  links?: Action[]
  /** Something the firm still has to supply: shown as a marked placeholder. */
  missing?: string
}

/** Titles on the left, text on the right. */
export const Rows: React.FC<SectionProps & { items: Row[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="rows">
        {items.map((i) => (
          <div id={i.id} key={i.title}>
            <H>{i.title}</H>
            <div className="stack">
              {i.text?.map((p) => <p key={p}>{p}</p>)}
              {i.list && <Bullets items={i.list} />}
              {i.links && (
                <ul className="links">
                  {i.links.map((l) => (
                    <li key={l.href}>
                      <A href={l.href} lang={section.lang}>
                        {l.label}
                      </A>
                    </li>
                  ))}
                </ul>
              )}
              {i.missing && (
                <p>
                  <span className="todo">{i.missing}</span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

const Figure: React.FC<{ media: Media; lang: Lang }> = ({ media: m, lang }) => (
  <figure>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt={m.alt[lang]} height={m.height} loading="lazy" src={m.url} width={m.width} />
    {m.caption[lang] && <figcaption>{m.caption[lang]}</figcaption>}
  </figure>
)

/** The firm's best-known work: a photograph beside the text, and the works it stands on. */
export const Feature: React.FC<
  SectionProps & {
    image: Media
    body: string[]
    facts: { title: string; text: string; href: string }[]
    more: Action[]
  }
> = ({ image, body, facts, more, title, lang, tone }) => (
  <Section lang={lang} tone={tone}>
    <div className="feature">
      <div className="stack">
        <h2>{title}</h2>
        {body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <Buttons actions={more} lang={lang} />
      </div>
      <Figure lang={lang} media={image} />
    </div>
    <ul className="facts">
      {facts.map((f) => (
        <li key={f.href}>
          <h3>
            <A href={f.href} lang={lang}>
              {f.title}
            </A>
          </h3>
          <p>{f.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Models, drawings and photographs, never larger than the files. */
export const Pictures: React.FC<SectionProps & { only: number[] }> = async ({ only, ...section }) => {
  const media = await getMedia()
  return (
    <Section {...section}>
      <ul className="pictures">
        {only.map((id) => (
          <li key={id}>
            <Figure lang={section.lang} media={media.find((m) => m.id === id)!} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Names of clients in large type. */
export const Names: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  </Section>
)

export const Partners: React.FC<
  SectionProps & { items: { name: string; logo?: Media; href?: string; link?: string }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="names partners">
      {items.map((p) => (
        <li key={p.name}>
          {p.name}
          {p.logo && <Figure lang={section.lang} media={p.logo} />}
          {p.href && (
            <p>
              <A href={p.href} lang={section.lang}>
                {p.link}
              </A>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)

/** The three fields, each with its drawing and the projects that include it. */
export const Fields: React.FC<SectionProps & { items: { field: Field; text: string }[] }> = async ({
  items,
  ...section
}) => {
  const { lang } = section
  const projects = await getProjects()
  return (
    <Section {...section}>
      <div className="fields">
        {items.map((i) => (
          <section id={i.field} key={i.field}>
            <FieldDrawing field={i.field} />
            <div className="stack">
              <h2>{FIELDS[lang][i.field]}</h2>
              <p>{i.text}</p>
              <h3>{UI[lang].withField}</h3>
              <ul className="links">
                {projects
                  .filter((p) => p.slug && p.fields.includes(i.field))
                  .map((p) => (
                    <li key={p.id}>
                      <A href={projectHref(p, lang)!} lang={lang}>
                        {p.title[lang]}
                      </A>
                    </li>
                  ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </Section>
  )
}
