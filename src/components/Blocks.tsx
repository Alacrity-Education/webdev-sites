import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'
import type { Action, Block, Fact, Media } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Photos } from './Photos'
import { Picture } from './Picture'

type Base = { title?: string; text?: string[]; tone?: 'pale' | 'sun'; id?: string }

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
  <ul className={wide ? 'ticks ticks-wide' : 'ticks'}>
    {items.map((i) => (
      <li key={i}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)

const Note: React.FC<{ children?: string }> = ({ children }) =>
  children ? (
    <p className="note">
      <Md>{children}</Md>
    </p>
  ) : null

/**
 * An office drawn to scale: 1rem is one metre, so the rectangle has the published area
 * and each square of its grid is 1 mp. The real shape of the room is not published.
 */
const WIDE: Record<number, number> = { 20: 5, 30: 6, 36: 6, 66: 11, 86: 10 }
const Plan: React.FC<{ mp: number }> = ({ mp }) => {
  const w = WIDE[mp] ?? Math.sqrt(mp)
  return (
    <span className="plan" style={{ width: `${w}rem`, height: `${mp / w}rem` }}>
      {mp}
      {'\u00a0'}mp
    </span>
  )
}

/** Offices announced as free, each with the date of its notice. */
type Office = { mp: number; place: string; date: string; text: string; href: string }
const Offices: React.FC<Base & { items: Office[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...s }) => (
  <Section {...s}>
    <ul className="offices">
      {items.map((o) => (
        <li key={o.href}>
          <div className="plan-box">
            <Plan mp={o.mp} />
          </div>
          <h3>{joined(o.place)}</h3>
          <p>
            <Md>{o.text}</Md>
          </p>
          <p className="small">
            <A href={o.href}>{joined(o.date)}</A>
          </p>
        </li>
      ))}
    </ul>
    <Note>{note}</Note>
    <Buttons actions={actions} />
  </Section>
)

const Modules: React.FC<Base & { sizes: number[]; groups: Group[]; note?: string }> = ({ sizes, groups, note, ...s }) => (
  <Section {...s}>
    <ul className="modules">
      {sizes.map((mp) => (
        <li key={mp}>
          <Plan mp={mp} />
        </li>
      ))}
    </ul>
    <p className="small modules-key">Desene la scara suprafeței: un pătrățel înseamnă 1 mp. Forma birourilor diferă.</p>
    <Groups groups={groups} />
    <Note>{note}</Note>
  </Section>
)

const Split: React.FC<Base & { image: Media; flip?: boolean; list?: string[]; rows?: Fact[]; actions?: Action[] }> = ({
  image, flip, list, rows, actions, title, text, ...s
}) => (
  <Section {...s}>
    <div className={flip ? 'split split-flip' : 'split'}>
      <div className="stack">
        <h2>{joined(title ?? '')}</h2>
        <Paragraphs text={text} />
        {list && <List items={list} />}
        {rows && <Rows items={rows} />}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} sizes="(max-width: 52rem) 100vw, 38rem" />
      </figure>
    </div>
  </Section>
)

/** Columns under small headings, with text, a list or a link. */
type Group = { title: string; text?: string[]; list?: string[]; link?: Action }
const Groups: React.FC<{ groups: Group[] }> = ({ groups }) => (
  <div className="groups">
    {groups.map((g) => (
      <div className="stack" key={g.title}>
        <h3>{joined(g.title)}</h3>
        <Paragraphs text={g.text} />
        {g.list && <List items={g.list} />}
        {g.link && (
          <p>
            <A href={g.link.href}>{g.link.label}</A>
          </p>
        )}
      </div>
    ))}
  </div>
)

const Details: React.FC<Base & { groups?: Group[]; list?: string[]; rows?: Fact[]; note?: string; actions?: Action[] }> = ({
  groups, list, rows, note, actions, ...s
}) => (
  <Section {...s}>
    {list && <List items={list} wide />}
    {groups && <Groups groups={groups} />}
    {rows && <Rows items={rows} />}
    <Note>{note}</Note>
    <Buttons actions={actions} />
  </Section>
)

/** Two short price tables: by area and by flat. */
type Table = { title: string; head: [string, string]; rows: [string, string][] }
const Prices: React.FC<Base & { tables: Table[]; note?: string; actions?: Action[] }> = ({ tables, note, actions, ...s }) => (
  <Section {...s}>
    <div className="prices">
      {tables.map((t) => (
        <table key={t.title}>
          <caption>{joined(t.title)}</caption>
          <thead>
            <tr>
              {t.head.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map(([a, b]) => (
              <tr key={a}>
                <th scope="row">{tight(a)}</th>
                <td>{tight(b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
    <Note>{note}</Note>
    <Buttons actions={actions} />
  </Section>
)

const Gallery: React.FC<Base & { images: Media[]; tall?: boolean; note?: string; actions?: Action[] }> = ({ images, tall, note, actions, ...s }) => (
  <Section {...s}>
    <Photos images={images} tall={tall} />
    <Note>{note}</Note>
    <Buttons actions={actions} />
  </Section>
)

/** Dated notices, newest first. */
type Item = { date: string; title: string; href: string; text?: string }
const News: React.FC<Base & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...s }) => (
  <Section {...s}>
    <ul className="news">
      {items.map((n) => (
        <li key={n.href}>
          <p className="small">{tight(n.date)}</p>
          <div>
            <h3>
              <A href={n.href}>{n.title}</A>
            </h3>
            {n.text && (
              <p>
                <Md>{n.text}</Md>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)

/** Links to the parts of a long page. */
const Jump: React.FC<{ items: Action[] }> = ({ items }) => (
  <nav aria-label="Pe această pagină" className="jump">
    <ul className="wrap">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{i.label}</A>
        </li>
      ))}
    </ul>
  </nav>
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
const Ask = async ({ title, text, id }: { title: string; text: string; id?: string }) => {
  const c = await getCompany()
  return (
    <section className="ask" id={id}>
      <div className="wrap">
        <div className="stack">
          <h2>{joined(title)}</h2>
          <p>
            <Md>{text}</Md>
          </p>
          <address>
            {tight(c.street)}, {tight(c.city)}
            <br />
            <A href={c.map}>Căutați adresa pe hartă</A>
          </address>
        </div>
        <Buttons
          actions={[
            { label: c.phone, href: tel(c.phone) },
            { label: c.mobiles[0]!, href: tel(c.mobiles[0]!) },
            { label: c.email, href: `mailto:${c.email}` },
          ]}
        />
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
            <a className="phone" href={tel(c.phone)}>
              {tight(c.phone)}
            </a>
          </dd>
        </div>
        <div>
          <dt>Mobil</dt>
          <dd>
            {c.mobiles.map((p) => (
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
            {tight(c.street)}, {tight(c.city)}
            <br />
            <A href={c.map}>Căutați adresa pe hartă</A>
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
  details: Details,
  gallery: Gallery,
  jump: Jump,
  modules: Modules,
  news: News,
  offices: Offices,
  placeholder: Placeholder,
  prices: Prices,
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
