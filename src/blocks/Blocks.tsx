import Link from 'next/link'
import React from 'react'
import { Letter } from '@/components/Logo'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { getCompany } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** First screen of the home page: what the firm does, beside the meaning of its mark. */
export const Opening: React.FC<{
  title: string
  lead: string
  actions: Action[]
  mark: { letter: 'e' | 'v'; small?: string; word: string }[]
}> = ({ title, lead, actions, mark }) => (
  <section className="opening">
    <div className="wrap">
      <div className="opening-text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <Buttons actions={actions} />
      </div>
      <p className="mark" id="eev">
        {mark.map((m, i) => (
          <span className="mark-row" key={m.word}>
            <Letter letter={m.letter} red={!i} />
            <span>
              {m.small && <span className="mark-small">{m.small} </span>}
              {m.word}{' '}
            </span>
          </span>
        ))}
      </p>
    </div>
  </section>
)

/** Three columns with a title and a line of text. */
export const Fields: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({
  items,
  ...section
}) => (
  <Section {...section}>
    <ul className="fields">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Links to the groups of the Competențe page. */
export const Purposes: React.FC<
  SectionProps & { items: { title: string; text: string; href: string }[] }
> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="purposes">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href}>{i.title}</Link>
          <span>{i.text}</span>
        </li>
      ))}
    </ul>
  </Section>
)

export const Steps: React.FC<SectionProps & { steps: string[] }> = ({ steps, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={s}>
          <span aria-hidden="true" className="step-n">
            {i + 1}
          </span>
          {s}
        </li>
      ))}
    </ol>
  </Section>
)

/** Titles on the left, text or a list on the right. */
export const Rows: React.FC<
  SectionProps & { items: { id?: string; title: string; text?: string[]; list?: string[] }[] }
> = ({ items, ...section }) => {
  // Without a section title the row titles come right under the page's h1.
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="rows">
        {items.map((i) => (
          <div id={i.id} key={i.title}>
            <H>{i.title}</H>
            <div className="stack">
              <Paragraphs text={i.text} />
              {i.list && (
                <ul className="bullets">
                  {i.list.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export const Text: React.FC<SectionProps & { body: string[] }> = ({ body, title, ...section }) => (
  <Section {...section}>
    <div className="about">
      {title && <h2>{title}</h2>}
      <div className="stack">
        <Paragraphs text={body} />
      </div>
    </div>
  </Section>
)

/** Office details beside the company's registration data. */
export async function ContactDetails({
  ask,
  company,
}: {
  ask: string[]
  company: [string, string][]
}) {
  const c = await getCompany()
  return (
    <section className="wrap contact">
      <div>
        <h2>Biroul din Cluj-Napoca</h2>
        <dl className="contact-list">
          <div>
            <dt>Telefon și fax</dt>
            <dd>
              <a className="nowrap" href={`tel:${c.phoneHref}`}>
                {c.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              {c.street}
              <br />
              {c.city}
            </dd>
            <dd className="more">
              <A href={c.map}>Căutați adresa pe Google Maps</A>
            </dd>
          </div>
          <div>
            <dt>Program</dt>
            <dd className="more">
              <span className="todo">De furnizat de firmă.</span> Sunați înainte de a veni la birou.
            </dd>
          </div>
        </dl>
        <p className="source">
          <Md>{c.source}</Md>
        </p>
      </div>
      <div>
        <h2>Pentru o ofertă</h2>
        <div className="stack">
          <p>Sunați sau scrieți la adresa de e-mail și spuneți:</p>
          <ul className="bullets">
            {ask.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p>
            <span className="todo">Onorarii și termene de predare: de furnizat de firmă.</span>
          </p>
        </div>
        <h2 className="second">Datele firmei</h2>
        <dl className="facts">
          {company.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="source">
          <Md>{c.source}</Md>
        </p>
      </div>
    </section>
  )
}
