import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Media } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Picture } from './Picture'
import { type Level, Units } from './Units'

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

/** Text only. */
const Text: React.FC<Base & { actions?: Action[] }> = ({ actions, ...s }) => (
  <Section {...s}>
    <Buttons actions={actions} />
  </Section>
)

/** Photos with a title and a text each: large rows with `rows`, otherwise cards. */
type Work = { id?: string; title: string; text: string; image: Media; href?: string }
const Works: React.FC<Base & { items: Work[]; rows?: boolean; actions?: Action[] }> = ({ items, rows, actions, ...s }) => (
  <Section {...s}>
    <ul className={rows ? 'work-rows' : 'work-cards'}>
      {items.map((i) => (
        <li id={i.id} key={i.title}>
          <Picture media={i.image} />
          <div>
            <h3>{i.href ? <A href={i.href}>{i.title}</A> : i.title}</h3>
            <p>
              <Md>{i.text}</Md>
            </p>
          </div>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

/** A wide drawing above its text. */
const Project: React.FC<Base & { image: Media; note: string; actions?: Action[] }> = ({ title, text, image, note, actions, ...s }) => (
  <Section {...s}>
    <div className="project">
      <div className="stack">
        <h2>{joined(title!)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        <figcaption>{note}</figcaption>
      </figure>
    </div>
  </Section>
)

const Points: React.FC<Base & { items: Fact[]; actions?: Action[] }> = ({ items, actions, ...s }) => (
  <Section {...s}>
    <dl className="points">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    <Buttons actions={actions} />
  </Section>
)

/** Label and text in two columns; `amounts` sets the second in bold on the right. */
const Rows: React.FC<Base & { items: Fact[]; amounts?: boolean; note?: string; actions?: Action[] }> = ({ items, amounts, note, actions, ...s }) => (
  <Section {...s}>
    <dl className={amounts ? 'rows amounts' : 'rows'}>
      {items.map((i, n) => (
        <div key={n}>
          <dt>
            <Md>{i.label}</Md>
          </dt>
          <dd>
            <Md>{i.text}</Md>
          </dd>
        </div>
      ))}
    </dl>
    {note && (
      <p className="source">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)

const Marks: React.FC<Base & { list: string[]; ordered?: boolean; actions?: Action[] }> = ({ list, ordered, actions, ...s }) => {
  const List = ordered ? 'ol' : 'ul'
  return (
    <Section {...s}>
      <List className={ordered ? 'numbered' : 'marks'}>
        {list.map((i) => (
          <li key={i}>
            <Md>{i}</Md>
          </li>
        ))}
      </List>
      <Buttons actions={actions} />
    </Section>
  )
}

/** Adverts by kind of property, each with the price and the day it was published. */
type Offer = { title: string; facts: string; price: string; negotiable?: boolean; date: string; code: string; href: string }
type OfferGroup = { id: string; title: string; all: Action; offers?: Offer[]; text?: string }
const Offers: React.FC<Base & { groups: OfferGroup[] }> = ({ groups, ...s }) => (
  <Section {...s}>
    <ul className="jump">
      {groups.map((g) => (
        <li key={g.id}>
          <A href={`#${g.id}`}>{g.title}</A>
        </li>
      ))}
    </ul>
    {groups.map((g) => (
      <section aria-labelledby={g.id} className="offers" key={g.id}>
        <h3 id={g.id}>{g.title}</h3>
        {g.offers && (
          <ul>
            {g.offers.map((o) => (
              <li key={o.code}>
                <p className="offer-title">
                  <A href={o.href}>{tight(o.title)}</A>
                  <span>{tight(o.facts)}</span>
                </p>
                <p className="offer-code">
                  <span>Cod {o.code}</span>
                  <span>{o.date}</span>
                </p>
                <p className="offer-price">
                  {tight(o.price)}
                  {o.negotiable && <span>negociabil</span>}
                </p>
              </li>
            ))}
          </ul>
        )}
        {g.text && <p>{joined(g.text)}</p>}
        <p className="offers-all">
          <A href={g.all.href}>{g.all.label}</A>
        </p>
      </section>
    ))}
  </Section>
)

const UnitsBlock: React.FC<Base & { levels: Level[]; actions?: Action[] }> = ({ levels, actions, ...s }) => (
  <Section {...s}>
    <Units levels={levels} />
    <Buttons actions={actions} />
  </Section>
)

const Quote: React.FC<{ title: string; text: string; by: string; actions?: Action[] }> = ({ title, text, by, actions }) => (
  <Section>
    <div className="quote">
      <h2>{joined(title)}</h2>
      <div className="stack">
        <blockquote>{joined(text)}</blockquote>
        <p>{by}</p>
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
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
          <a className="ask-phone" href={tel(c.phones[0]!)}>
            {tight(c.phones[0]!)}
          </a>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
            <br />
            {tight(c.street)}, {c.city}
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
            {c.phones.map((p) => (
              <a className="phone big" href={tel(p)} key={p}>
                {tight(p)}
              </a>
            ))}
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
          <dt>Sediu</dt>
          <dd>
            {tight(c.street)}, {c.city}
            <br />
            {c.place}
            <br />
            <A href={c.map}>Vedeți pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>
            <strong>De completat:</strong> zilele și orele de lucru. Sunați înainte de a veni la sediu.
          </dd>
        </div>
        <div>
          <dt>Pe alte rețele</dt>
          <dd>
            <A className="phone" href={c.facebook}>
              Pagina de Facebook
            </A>
            <A className="phone" href={c.youtube}>
              Canalul de YouTube
            </A>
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
  marks: Marks,
  offers: Offers,
  placeholder: Placeholder,
  points: Points,
  project: Project,
  quote: Quote,
  rows: Rows,
  text: Text,
  units: UnitsBlock,
  works: Works,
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
