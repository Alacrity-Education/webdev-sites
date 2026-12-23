import React from 'react'
import { A, Buttons, Md, Paragraphs } from '@/components/Md'
import { Phone } from '@/components/Phone'
import { Photo } from '@/components/Photo'
import { getCompany } from '@/data/site'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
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
    note?: string
  }
> = ({ items, actions, note, ...section }) => (
  <Section {...section}>
    <div className="rows">
      {items.map((i) => (
        <div id={i.id} key={i.title}>
          <h3>{i.href ? <A href={i.href}>{i.title}</A> : i.title}</h3>
          <div className="stack">
            {i.names && (
              <ul className="names">
                {i.names.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
            <Paragraphs text={i.text} />
            {i.list && <Bullets items={i.list} />}
          </div>
        </div>
      ))}
    </div>
    {note && (
      <p className="rows-note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)

/** Phones, e-mail and address, from content/globals/company.json. */
export const Contact: React.FC<SectionProps & { form: Action }> = async ({
  form,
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
            </p>
          ))}
        </div>
        <div>
          <h2>E-mail</h2>
          <p className="mail">
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <p>
            <A href={form.href}>{form.label}</A>
          </p>
          <h2>Adresă</h2>
          <p>
            {c.street}
            <br />
            {c.place}
          </p>
          <p>
            <A href={c.map}>Strada pe hartă</A>
          </p>
        </div>
      </div>
    </Section>
  )
}
