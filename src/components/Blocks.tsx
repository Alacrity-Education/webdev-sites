import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Media } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'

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

const List: React.FC<{ items: string[]; wide?: boolean }> = ({ items, wide }) => (
  <ul className={wide ? 'marks marks-wide' : 'marks'}>
    {items.map((i) => (
      <li key={i}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)

/**
 * A surface drawn as flutes, like the column in the logo: one line for every
 * `unit` m², the first `part` of them in the strong colour.
 */
type Area = { total: number; part: number; unit: number; partLabel: string; restLabel: string; unitLabel: string }
const Site: React.FC<Base & { area: Area; rows: Fact[]; actions?: Action[] }> = ({ area, rows, actions, ...s }) => {
  const lines = Array.from({ length: area.total / area.unit }, (_, i) => i)
  const filled = area.part / area.unit
  return (
    <Section {...s}>
      <figure className="area">
        <svg aria-hidden="true" preserveAspectRatio="none" viewBox={`0 0 ${lines.length * 10 - 4} 10`}>
          {lines.map((i) => (
            <rect className={i < filled ? 'on' : undefined} height="10" key={i} width="6" x={i * 10} />
          ))}
        </svg>
        <figcaption>
          <span className="key on">{tight(area.partLabel)}</span>
          <span className="key">{tight(area.restLabel)}</span>
          <span className="unit">{tight(area.unitLabel)}</span>
        </figcaption>
      </figure>
      <dl className="figures">
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{tight(r.text)}</dd>
          </div>
        ))}
      </dl>
      <Buttons actions={actions} />
    </Section>
  )
}

/** What the company offers: one wide row each, photo beside text. */
type Offer = { title: string; text: string; note?: string; href: string; link: string; image: Media }
const Offers: React.FC<Base & { items: Offer[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <ul className="offers">
      {items.map((i) => (
        <li key={i.href}>
          <div className="offer-photo">
            <Picture media={i.image} />
            {i.image.caption && <p className="photo-note">{i.image.caption}</p>}
          </div>
          <div className="stack">
            <h3>{joined(i.title)}</h3>
            <p>
              <Md>{i.text}</Md>
            </p>
            {i.note && (
              <p>
                <strong>
                  <Md>{i.note}</Md>
                </strong>
              </p>
            )}
            <p>
              <A href={i.href}>{i.link}</A>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** Text, a list or rows beside a photo. */
const Split: React.FC<Base & { image: Media; flip?: boolean; list?: string[]; rows?: Fact[]; actions?: Action[] }> = ({
  image, flip, list, rows, actions, title, text, ...s
}) => (
  <Section {...s}>
    <div className={flip ? 'split split-flip' : 'split'}>
      <div className="stack">
        <h2>{title}</h2>
        <Paragraphs text={text} />
        {list && <List items={list} />}
        {rows && <Rows items={rows} />}
        <Buttons actions={actions} />
      </div>
      <Picture media={image} />
    </div>
  </Section>
)

const Details: React.FC<Base & { list?: string[]; rows?: Fact[]; actions?: Action[] }> = ({ list, rows, actions, ...s }) => (
  <Section {...s}>
    {list && <List items={list} wide />}
    {rows && <Rows items={rows} />}
    <Buttons actions={actions} />
  </Section>
)

const Gallery: React.FC<Base & { images: Media[] }> = ({ images, ...s }) => (
  <Section {...s}>
    <Photos images={images} />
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
const Ask = async ({ title, text }: { title: string; text: string }) => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div className="stack">
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text}</Md>
          </p>
        </div>
        <Buttons actions={c.phones.map((p) => ({ label: p, href: tel(p) }))} />
      </div>
    </section>
  )
}

const Contact: React.FC = async () => {
  const c = await getCompany()
  return (
    <Section>
      <dl className="rows rows-contact">
        <div>
          <dt>Telefon</dt>
          <dd>
            {c.phones.map((p) => (
              <a className="phone phone-big" href={tel(p)} key={p}>
                {tight(p)}
              </a>
            ))}
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            {tight(c.street)}
            <br />
            {tight(c.city)}
            <br />
            <A href={c.map}>Vedeți adresa pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <A href="https://indus.ro/">Adresa de e-mail este pe indus.ro</A>
          </dd>
        </div>
        <div>
          <dt>Firma</dt>
          <dd>{c.name}</dd>
        </div>
      </dl>
    </Section>
  )
}

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  ask: Ask,
  contact: Contact,
  details: Details,
  gallery: Gallery,
  offers: Offers,
  placeholder: Placeholder,
  site: Site,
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
