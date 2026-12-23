import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Media, Shop } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Picture } from './Picture'
import { Star } from './Star'

type Base = { title?: string; text?: string[]; tone?: 'pale'; id?: string }

const Section: React.FC<Base & { children?: React.ReactNode }> = ({ title, text, tone, id, children }) => (
  <section className={tone ? `band ${tone}` : 'band'} id={id}>
    <div className="wrap">
      {(title || text) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)

const Rows: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="rows">
    {items.map((i) => (
      <div key={i.label}>
        <dt>{joined(i.label)}</dt>
        <dd>
          <Md>{i.text}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

/** Text on the left, rows of label and text on the right. */
const Details: React.FC<Base & { rows?: Fact[]; actions?: Action[] }> = ({ rows, actions, title, text, ...s }) => (
  <Section {...s}>
    <div className="pair">
      <div className="stack">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      {rows && <Rows items={rows} />}
    </div>
  </Section>
)

/** Text and a photo side by side. */
const Split: React.FC<Base & { image: Media; actions?: Action[] }> = ({ image, actions, title, text, ...s }) => (
  <Section {...s}>
    <div className="pair pair-photo">
      <div className="stack">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <Picture media={image} sizes="(min-width: 60rem) 38rem, 100vw" />
    </div>
  </Section>
)

/** Shops as cards: the photo or logo the company shows, or the star. */
const Shops: React.FC<Base & { items: Shop[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <ul className="shops">
      {items.map((i) => (
        <li key={i.name}>
          {i.image ? (
            <Picture media={i.image} sizes="(min-width: 60rem) 25rem, 50vw" />
          ) : (
            <span className="shop-star">
              <Star />
            </span>
          )}
          <h3>{i.name}</h3>
          <p>{i.kind}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** The same shops as a short list of names. */
const ShopNames: React.FC<Base & { items: Shop[]; actions?: Action[] }> = ({ items, actions, ...s }) => (
  <Section {...s}>
    <ul className="names">
      {items.map((i) => (
        <li key={i.name}>
          <Star />
          <span>
            <strong>{i.name}</strong>
            {i.kind}
          </span>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

const Hours = async ({ rows, actions, text, title, ...s }: Base & { rows?: Fact[]; actions?: Action[] }) => {
  const c = await getCompany()
  return (
    <Section {...s}>
      <div className="pair">
        <div className="stack">
          <h2>{title}</h2>
          <p>
            <Md>{c.hoursNote}</Md>
          </p>
          <Paragraphs text={text} />
          <Buttons actions={actions} />
        </div>
        <Rows items={[...c.hours.map((h) => ({ label: h.days, text: h.time })), ...(rows ?? [])]} />
      </div>
    </Section>
  )
}

/** Documents on the company's site, with their date, and the page that lists the older ones. */
type Doc = { label: string; date: string; href: string }
const Docs: React.FC<Base & { items: Doc[]; archive: Action }> = ({ items, archive, title, text, ...s }) => (
  <Section {...s}>
    <div className="pair">
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        <p>
          <A href={archive.href}>{archive.label}</A>
        </p>
      </div>
      <ul className="docs">
        {items.map((d) => (
          <li key={d.href}>
            <A href={d.href}>{joined(d.label)}</A>
            <span>PDF, {tight(d.date)}</span>
          </li>
        ))}
      </ul>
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

/** The closing strip with the way to reach the company. */
const Ask = async ({ id, title, text }: { id?: string; title: string; text: string }) => {
  const c = await getCompany()
  return (
    <section className="ask" id={id}>
      <div className="wrap">
        <div className="stack">
          <h2>{title}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <Buttons
          actions={[...c.phones.map((p) => ({ label: p, href: tel(p) })), { label: c.email, href: `mailto:${c.email}` }]}
        />
      </div>
    </section>
  )
}

/** The ways to reach the company, laid out like the hours above it. */
const Contact = async ({ title, ...s }: Base) => {
  const c = await getCompany()
  return (
    <Section id="adresa" {...s}>
      <div className="pair">
        <h2>{title}</h2>
        <dl className="rows">
          <div>
            <dt>Telefon</dt>
            <dd>
              {c.phones.map((p) => (
                <a className="phone" href={tel(p)} key={p}>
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
            <dt>Fax</dt>
            <dd>{tight(c.fax)}</dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              {tight(c.street)}, {c.city}, {c.county}, cod poștal {c.postcode}
              <br />
              <A href={c.map}>Clădirea Luceafărul pe hartă</A>
            </dd>
          </div>
          <div>
            <dt>Societatea</dt>
            <dd>
              {c.name}, CUI {c.taxId}, {c.register}
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  contact: Contact,
  details: Details,
  docs: Docs,
  hours: Hours,
  placeholder: Placeholder,
  shopNames: ShopNames,
  shops: Shops,
  split: Split,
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
