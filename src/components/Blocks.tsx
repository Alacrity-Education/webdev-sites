import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Media } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'
import { Plan } from './Plan'

type Base = { title?: string; text?: string[]; tone?: 'pale'; id?: string }

const Section: React.FC<Base & { children?: React.ReactNode }> = ({ title, text, tone, id, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap">
      {title && (
        <div className="section-head">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)

const PlanBlock: React.FC<Base & { lists?: boolean; originals?: Media[]; actions?: Action[] }> = ({ lists, originals, actions, ...s }) => (
  <Section {...s}>
    <Plan lists={lists} originals={originals} />
    <Buttons actions={actions} />
  </Section>
)

/** `lead` makes the first photo large, `wide` sets two in a row. */
const Gallery: React.FC<Base & { images: Media[]; lead?: boolean; wide?: boolean; note?: string; actions?: Action[] }> = ({
  images, lead, wide, note, actions, ...s
}) => (
  <Section {...s}>
    <Photos images={images} look={lead ? 'photos-lead' : wide ? 'photos-wide' : undefined} />
    {note && <p className="source">{note}</p>}
    <Buttons actions={actions} />
  </Section>
)

/** A photo beside text, with distances in large figures. */
const Place: React.FC<Base & { image: Media; note?: string; rows?: Fact[]; actions?: Action[] }> = ({ image, note, rows, actions, title, text, ...s }) => (
  <Section {...s}>
    <div className="split">
      <div className="stack">
        <h2>{joined(title!)}</h2>
        <Paragraphs text={text} />
        {rows && (
          <dl className="distances">
            {rows.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{joined(r.text)}</dd>
              </div>
            ))}
          </dl>
        )}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        {note && <figcaption>{note}</figcaption>}
      </figure>
    </div>
  </Section>
)

type Step = { title: string; text: string; image: Media }
const Steps: React.FC<Base & { items: Step[]; actions?: Action[] }> = ({ items, actions, ...s }) => (
  <Section {...s}>
    <ol className="steps">
      {items.map((i) => (
        <li key={i.title}>
          <Picture media={i.image} small />
          <h3>{i.title}</h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ol>
    <Buttons actions={actions} />
  </Section>
)

const Points: React.FC<Base & { items: Fact[]; actions?: Action[] }> = ({ items, actions, ...s }) => (
  <Section {...s}>
    <dl className="points">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>{joined(i.text)}</dd>
        </div>
      ))}
    </dl>
    <Buttons actions={actions} />
  </Section>
)

const Price: React.FC<{ title: string; amount: string; text: string; list: string[]; actions: Action[] }> = ({ title, amount, text, list, actions }) => (
  <section className="price">
    <div className="wrap">
      <div className="stack">
        <h2>
          {title} <strong>{tight(amount)}</strong>
        </h2>
        <p>{joined(text)}</p>
        <Buttons actions={actions} />
      </div>
      <ul className="marks">
        {list.map((i) => (
          <li key={i}>{joined(i)}</li>
        ))}
      </ul>
    </div>
  </section>
)

/** Something the company still has to supply. */
const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{text}</Md>
    </p>
  </div>
)

/** The closing strip with the ways to reach the company. */
const Ask = async ({ title, text }: { title: string; text: string }) => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div className="stack">
          <h2>{joined(title)}</h2>
          <p>{joined(text)}</p>
        </div>
        <div className="stack">
          <a className="ask-phone" href={tel(c.phone)}>
            {tight(c.phone)}
          </a>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
            <br />
            Adresa proiectului: {tight(c.street)}, {c.city}
          </p>
        </div>
      </div>
    </section>
  )
}

const Contact = async () => {
  const c = await getCompany()
  return (
    <Section>
      <dl className="rows">
        <div>
          <dt>Telefon</dt>
          <dd>
            <a className="phone big" href={tel(c.phone)}>
              {tight(c.phone)}
            </a>
            {c.hours}. Sună înainte de a veni.
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a className="phone" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </dd>
        </div>
        <div>
          <dt>Messenger</dt>
          <dd>
            <A href={c.messenger}>Scrie-ne pe Messenger</A>
          </dd>
        </div>
        <div>
          <dt>Adresa proiectului</dt>
          <dd>
            {tight(c.street)}, {c.city}
            <br />
            <A href={c.map}>Caută adresa pe hartă</A>
          </dd>
        </div>
      </dl>
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  contact: Contact,
  gallery: Gallery,
  place: Place,
  placeholder: Placeholder,
  plan: PlanBlock,
  points: Points,
  price: Price,
  steps: Steps,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
