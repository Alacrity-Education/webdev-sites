import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { Phone } from '@/components/Phone'
import { getCompany } from '@/data/site'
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

/** Paragraphs, then an optional list and buttons, with a photograph beside them if there is one. */
export const Text: React.FC<
  SectionProps & { body?: string[]; list?: string[]; actions?: Action[]; image?: Media }
> = ({ body, list, actions, image, ...section }) => {
  const text = (
    <div className="stack prose">
      <Paragraphs text={body} />
      {list && <Bullets items={list} />}
      <Buttons actions={actions} />
    </div>
  )
  return (
    <Section {...section}>
      {image ? (
        <div className="beside">
          {text}
          <Photo media={image} />
        </div>
      ) : (
        text
      )}
    </Section>
  )
}

/** Titles on the left, text, a list or names on the right. */
export const Rows: React.FC<
  SectionProps & {
    items: { id?: string; title: string; text?: string[]; list?: string[]; names?: string[]; href?: string }[]
    actions?: Action[]
  }
> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <div className="rows">
      {items.map((i) => (
        <div id={i.id} key={i.title}>
          <h3>{i.href ? <A href={i.href}>{i.title}</A> : i.title}</h3>
          <div className="stack">
            <Paragraphs text={i.text} />
            {i.list && <Bullets items={i.list} />}
            {i.names && (
              <ul className="names">
                {i.names.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)

/** Attestations and certificates: the data on the left, the scan on the right. */
export const Papers: React.FC<
  SectionProps & {
    items: { id: string; title: string; text?: string; rows: [string, string][]; image: Media; scan: Action }[]
  }
> = ({ items, ...section }) => (
  <Section {...section}>
    {items.map((i) => (
      <div className="paper" id={i.id} key={i.id}>
        <div>
          <h2>{i.title}</h2>
          {i.text && (
            <p>
              <Md>{i.text}</Md>
            </p>
          )}
          <dl className="facts">
            {i.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p>
            <A href={i.scan.href}>{i.scan.label}</A>
          </p>
        </div>
        <Photo media={i.image} />
      </div>
    ))}
  </Section>
)

/** The three papers in short, for the home page. */
export const PaperList: React.FC<
  SectionProps & { items: { title: string; text: string; note: string }[]; actions?: Action[] }
> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="paper-list">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>{i.text}</p>
          <p>{i.note}</p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

/** Phones, e-mail and address, from content/globals/company.json. */
export const Contact: React.FC<SectionProps & { rows: [string, string][] }> = async ({
  rows,
  ...section
}) => {
  const c = await getCompany()
  return (
    <Section {...section}>
      <div className="contact">
        <div>
          <h2>Telefon</h2>
          {c.phones.map((p) => (
            <p className="big" key={p.href}>
              <Phone line={p} />
              <small>{p.note}</small>
            </p>
          ))}
        </div>
        <div>
          <h2>E-mail</h2>
          <p className="mail">
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <h2>Adresă</h2>
          <p>
            {c.street}
            <br />
            {c.place}
          </p>
          <p>
            <A href={c.map}>Căutați strada pe hartă</A>
          </p>
        </div>
      </div>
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
}
