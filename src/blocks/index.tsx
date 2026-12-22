/**
 * Every block a page can use. Fields are typed in src/lib/types.ts; a page lists its blocks in
 * content/pages/<slug>.json under `layout`, each with a `blockType` from the map at the bottom.
 */
import React from 'react'

import { Img } from '@/components/Img'
import { Address } from '@/components/Address'
import { OpenNow } from '@/components/OpenNow'
import { Body, Inline, Links, SmartLink } from '@/components/Text'
import { WeekHours } from '@/components/WeekHours'
import { getPosts, getSite } from '@/data'
import { formatDate } from '@/lib/dates'
import type * as T from '@/lib/types'

const cls = (b: T.Block, extra = '') => `block${b.tone === 'tint' ? ' tint' : ''}${extra && ` ${extra}`}`

/** Every section: heading, optional intro, content below. */
const Section = ({ b, title, intro, children }: { b: T.Block; title: string; intro?: string; children: React.ReactNode }) => (
  <section className={cls(b)} id={b.id}>
    <div className="wrap">
      <h2>{title}</h2>
      {intro && <p className="intro"><Inline text={intro} /></p>}
      {children}
    </div>
  </section>
)

const Hero = (b: T.HeroBlock) => (
  <section className="hero">
    <div className="hero-text">
      <h1>{b.title}</h1>
      <p className="lead">{b.text}</p>
      <Links links={b.links} />
    </div>
    <Img media={b.image} sizes="(max-width: 860px) 100vw, 60vw" priority />
  </section>
)

const Quick = (b: T.QuickBlock) => {
  const { hours, hoursNote, contact } = getSite()
  return (
    <section className="block" id={b.id}>
      <div className="wrap">
        <h2 className="sr">Pe scurt</h2>
        <ul className="cards">
          <li className="navy">
            <h3>Orar</h3>
            <OpenNow hours={hours} />
            <WeekHours hours={hours} />
            <p>{hoursNote}</p>
          </li>
          <li>
            <h3>{b.permit.title}</h3>
            <Body parts={b.permit.body} />
            <p className="more"><SmartLink href={b.permit.link.href}>{b.permit.link.label}</SmartLink></p>
          </li>
          <li>
            <h3>Unde ne găsești</h3>
            <Address />
            <p><SmartLink href={contact.phone.href}><b>{contact.phone.label}</b></SmartLink></p>
            <p className="more"><SmartLink href={contact.map}>Vezi pe hartă</SmartLink></p>
          </li>
        </ul>
      </div>
    </section>
  )
}

const Facts = (b: T.FactsBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <dl className="facts">
      {b.items.map((f) => (
        <div key={f.value}>
          <dt>{f.value}</dt>
          <dd><Inline text={f.text} /></dd>
        </div>
      ))}
    </dl>
    {b.more && <Links links={[b.more]} />}
  </Section>
)

const Split = (b: T.SplitBlock) => (
  <section className={cls(b, `split${b.flip ? ' flip' : ''}`)} id={b.id}>
    <div className="wrap">
      <figure>
        <Img media={b.image} sizes="(max-width: 800px) 100vw, 50vw" />
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
      <div className="prose">
        <h2>{b.title}</h2>
        <Body parts={b.body} />
        <Links links={b.links} />
      </div>
    </div>
  </section>
)

const Prose = (b: T.ProseBlock) => (
  <Section b={b} title={b.title}>
    <div className="prose"><Body parts={b.body} /><Links links={b.links} /></div>
  </Section>
)

const Cards = (b: T.CardsBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <ul className="cards">
      {b.items.map((c) => (
        <li key={c.title} id={c.id}><h3>{c.title}</h3>{c.period && <p className="meta">{c.period}</p>}<Body parts={c.body} /></li>
      ))}
    </ul>
  </Section>
)

const Rows = (b: T.RowsBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <dl className="rows">
      {b.items.map((r, i) => (
        <div key={i}><dt>{r.key}</dt><dd><Inline text={r.text} /></dd></div>
      ))}
    </dl>
    <Links links={b.links} />
  </Section>
)

const Prices = (b: T.PricesBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <table>
      <thead><tr>{b.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>
        {b.rows.map(([label, ...cells]) => (
          <tr key={label}><th scope="row">{label}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
    {b.note && <p className="intro">{b.note}</p>}
  </Section>
)

const News = (b: T.NewsBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <ul className="cards">
      {getPosts().filter((p) => p.images[0]).slice(0, b.limit).map((p) => (
        <li key={p.slug} className="photo">
          <Img media={p.images[0]!} sizes="(max-width: 640px) 100vw, 33vw" />
          <h3><SmartLink href={`/activitati/${p.slug}`}>{p.title}</SmartLink></h3>
          <p>{p.summary}</p>
          <p className="meta">{formatDate(p.publishedAt)}</p>
        </li>
      ))}
    </ul>
    {/* The full list also names the posts that have no photo to show. */}
    {!b.limit && getPosts().filter((p) => !p.images[0]).map((p) => (
      <p key={p.slug}>
        <SmartLink href={`/activitati/${p.slug}`}>{p.title}</SmartLink>, {formatDate(p.publishedAt)}
      </p>
    ))}
    {b.more && <Links links={[b.more]} />}
  </Section>
)

const Docs = (b: T.DocsBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <ul className={b.compact ? 'docs compact' : 'docs'}>
      {b.items.map((d) => (
        <li key={d.href}><SmartLink href={d.href}>{d.label}</SmartLink>{d.note && <span>{d.note}</span>}</li>
      ))}
    </ul>
  </Section>
)

const Contact = (b: T.ContactBlock) => {
  const { contact, hours, hoursNote } = getSite()
  return (
    <section className="block" id={b.id}>
      <div className="wrap">
        <ul className="cards">
          <li className="navy" id="orar">
            <h2>Când ne poți vizita</h2>
            <OpenNow hours={hours} />
            <WeekHours hours={hours} />
            <p>{hoursNote}</p>
          </li>
          <li id="adresa">
            <h2>Unde locuim</h2>
            <Address />
            <p className="more"><SmartLink href={contact.map}>Vezi pe hartă</SmartLink></p>
          </li>
          <li id="telefon">
            <h2>Telefon și e-mail</h2>
            <p><SmartLink href={contact.phone.href}><b>{contact.phone.label}</b></SmartLink></p>
            <ul className="plain">
              {contact.emails.map((e) => <li key={e.href}><SmartLink href={e.href}>{e.label}</SmartLink></li>)}
            </ul>
          </li>
        </ul>
      </div>
    </section>
  )
}

const Placeholder = (b: T.PlaceholderBlock) => (
  <aside className="block" id={b.id}>
    <div className="wrap"><p className="missing"><strong>De completat de bibliotecă:</strong> <Inline text={b.text} /></p></div>
  </aside>
)

const MAP: { [K in T.Block['blockType']]: (b: Extract<T.Block, { blockType: K }>) => React.ReactNode } = {
  hero: Hero,
  quick: Quick,
  facts: Facts,
  split: Split,
  prose: Prose,
  cards: Cards,
  rows: Rows,
  prices: Prices,
  news: News,
  docs: Docs,
  contact: Contact,
  placeholder: Placeholder,
}

export const Blocks = ({ blocks }: { blocks: T.Block[] }) => (
  <>
    {blocks.map((b, i) => {
      const Block = MAP[b.blockType] as ((b: T.Block) => React.ReactNode) | undefined
      if (!Block) throw new Error(`content: unknown blockType "${b.blockType}"`)
      return <React.Fragment key={i}>{Block(b)}</React.Fragment>
    })}
  </>
)
