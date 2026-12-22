/**
 * Every block a page can use. Fields are typed in src/lib/types.ts; a page lists its blocks in
 * content/pages/<slug>.json under `layout`, each with a `blockType` from the map at the bottom.
 */
import React from 'react'

import { AgendaList } from '@/components/AgendaList'
import { CatalogForm } from '@/components/CatalogForm'
import { Holiday } from '@/components/Holiday'
import { Img } from '@/components/Img'
import { OpenNow } from '@/components/OpenNow'
import { Body, Inline, Links, SmartLink } from '@/components/Text'
import { WeekHours } from '@/components/WeekHours'
import { getAgenda, getPosts, getSite } from '@/data'
import { formatDate, nowInRomania } from '@/lib/dates'
import type * as T from '@/lib/types'

/** Heading on the left, content on the right; one column on a phone. */
const Side = ({ b, title, intro, children }: { b: T.Block; title: string; intro?: string; children: React.ReactNode }) => (
  <section className={`block side tone-${b.tone ?? 'plain'}`} id={b.id}>
    <div className="wrap">
      <div className="side-head">
        <h2>{title}</h2>
        {intro && <p><Inline text={intro} /></p>}
      </div>
      <div className="side-body">{children}</div>
    </div>
  </section>
)

const Hero = (b: T.HeroBlock) => {
  const site = getSite()
  return (
    <section className="hero">
      <div className="wall">
        <div className="wrap">
          <div className="hero-text">
            <h1>{b.title}</h1>
            <p className="lead">{b.text}</p>
            <CatalogForm catalog={site.catalog} id="cauta-acasa" />
            <p className="popular"><strong>{b.popular.label}</strong> {b.popular.names.join(', ')}.</p>
          </div>
        </div>
        <div className="porthole"><Img media={b.image} sizes="(max-width: 900px) 80vw, 46vw" priority /></div>
      </div>
      <div className="slab">
        <OpenNow hours={site.hours} />
        <WeekHours hours={site.hours} />
        <p className="slab-address">
          {site.contact.street}, {site.contact.city}<br />
          <SmartLink href="/contact">Cum ajungi și contact</SmartLink>
        </p>
      </div>
    </section>
  )
}

const HolidayBlock = (_: T.HolidayBlock) => {
  const { hours } = getSite()
  return (
    <Holiday hours={hours} today={nowInRomania().ymd}>
      <Links links={[{ label: 'Detalii despre programul de sărbători', href: hours.special.href }]} />
    </Holiday>
  )
}

const Agenda = (b: T.AgendaBlock) => (
  <section className={`block agenda-block tone-${b.tone ?? 'plain'}`} id={b.id}>
    <div className={`wrap${b.image ? ' with-image' : ''}`}>
      <div>
        <h2>{b.title}</h2>
        {b.intro && <p className="intro"><Inline text={b.intro} /></p>}
        <AgendaList items={getAgenda()} today={nowInRomania().ymd} show={b.show} />
        {b.more && <Links links={[b.more]} />}
      </div>
      {b.image && (
        <figure>
          <Img media={b.image} sizes="(max-width: 900px) 100vw, 40vw" />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      )}
    </div>
  </section>
)

const Steps = (b: T.StepsBlock) => (
  <section className={`block steps tone-${b.tone ?? 'plain'}`} id={b.id}>
    <div className="wrap">
      <h2>{b.title}</h2>
      {b.intro && <p className="intro"><Inline text={b.intro} /></p>}
      <ol>
        {b.steps.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p><Inline text={s.text} /></p>
          </li>
        ))}
      </ol>
      {b.more && <Links links={[b.more]} />}
    </div>
  </section>
)

const Facts = (b: T.FactsBlock) => (
  <section className={`block facts tone-${b.tone ?? 'plain'}`} id={b.id}>
    <div className="wrap">
      <h2>{b.title}</h2>
      <dl>
        {b.items.map((f) => (
          <div key={f.unit + f.value}>
            <dt><b>{f.value}</b> {f.unit}</dt>
            <dd><Inline text={f.text} /></dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

const Split = (b: T.SplitBlock) => (
  <section className={`block split tone-${b.tone ?? 'plain'}${b.flip ? ' flip' : ''}`} id={b.id}>
    <div className="wrap">
      <figure className={b.image.height > b.image.width * 1.3 ? 'portrait' : undefined}>
        <Img media={b.image} sizes="(max-width: 900px) 100vw, 50vw" />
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

const Rooms = (b: T.RoomsBlock) => (
  <section className={`block rooms tone-${b.tone ?? 'plain'}`} id={b.id}>
    <div className="wrap">
      <h2>{b.title}</h2>
      {b.intro && <p className="intro"><Inline text={b.intro} /></p>}
      <ul>
        {b.items.map((r) => (
          <li key={r.title}>
            <Img media={r.image} sizes="(max-width: 700px) 100vw, 50vw" />
            <h3>{r.href ? <SmartLink href={r.href}>{r.title}</SmartLink> : r.title}</h3>
            <p><Inline text={r.text} /></p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

const Prose = (b: T.ProseBlock) => (
  <Side b={b} title={b.title}>
    <div className="prose"><Body parts={b.body} /><Links links={b.links} /></div>
  </Side>
)

const Rows = (b: T.RowsBlock) => (
  <Side b={b} title={b.title} intro={b.intro}>
    <ul className="rows">
      {b.items.map((r) => (
        <li key={r.title}>
          <h3>{r.title}</h3>
          {r.meta && <p className="meta">{r.meta}</p>}
          <p><Inline text={r.text} /></p>
          <Links links={r.links} />
        </li>
      ))}
    </ul>
  </Side>
)

const Timeline = (b: T.TimelineBlock) => (
  <Side b={b} title={b.title}>
    <ol className="timeline">
      {b.items.map((t) => (
        <li key={t.year}><b>{t.year}</b><p><Inline text={t.text} /></p></li>
      ))}
    </ol>
  </Side>
)

const News = (b: T.NewsBlock) => (
  <Side b={b} title={b.title} intro={b.intro}>
    <ul className="news">
      {getPosts().filter((p) => !b.skip?.includes(p.kind)).slice(0, b.limit).map((p) => (
        <li key={p.slug}>
          <p className="meta">{p.kind} · publicat {formatDate(p.publishedAt)}</p>
          <h3><SmartLink href={`/noutati/${p.slug}`}>{p.title}</SmartLink></h3>
          <p>{p.summary}</p>
        </li>
      ))}
    </ul>
    {b.more && <Links links={[b.more]} />}
  </Side>
)

const Docs = (b: T.DocsBlock) => (
  <Side b={b} title={b.title} intro={b.intro}>
    <ul className="docs">
      {b.items.map((d) => (
        <li key={d.href}><SmartLink href={d.href}>{d.label}</SmartLink>{d.date && <span>{d.date}</span>}</li>
      ))}
    </ul>
  </Side>
)

const Search = (b: T.SearchBlock) => (
  <section className="block search-block wall" id={b.id}>
    <div className="wrap">
      <h2>{b.title}</h2>
      <p className="lead">{b.text}</p>
      <CatalogForm catalog={getSite().catalog} id="cauta-catalog" />
    </div>
  </section>
)

const Books = (b: T.BooksBlock) => (
  <Side b={b} title={b.title} intro={b.intro}>
    <ol className="books">
      {b.items.map((x) => <li key={x.title}><cite>{x.title}</cite><span>{x.author}</span></li>)}
    </ol>
  </Side>
)

const Contact = (b: T.ContactBlock) => {
  const { contact, hours } = getSite()
  return (
    <section className="block contact" id={b.id}>
      <div className="wrap">
        <div>
          <h2>Adresă</h2>
          <address>{contact.street}<br />{contact.city}</address>
          <Links links={[{ label: 'Deschide în Google Maps', href: contact.map }]} />
        </div>
        <div>
          <h2>Program cu publicul</h2>
          <OpenNow hours={hours} />
          <WeekHours hours={hours} />
          <p>Sâmbăta și duminica nu este anunțat program cu publicul.</p>
        </div>
        <div>
          <h2>Telefon și e-mail</h2>
          <dl className="phones">
            {contact.phones.map((p) => (
              <div key={p.tel}><dt>{p.label}</dt><dd><a href={`tel:${p.tel}`}>{p.number}</a></dd></div>
            ))}
            <div><dt>E-mail</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
          </dl>
          <p>La solicitările trimise prin e-mail, biblioteca răspunde în 3 zile lucrătoare.</p>
        </div>
      </div>
    </section>
  )
}

const Placeholder = (b: T.PlaceholderBlock) => (
  <aside className="block placeholder" id={b.id}>
    <div className="wrap"><p><strong>De completat de bibliotecă:</strong> {b.text}</p></div>
  </aside>
)

const MAP: { [K in T.Block['blockType']]: (b: Extract<T.Block, { blockType: K }>) => React.ReactNode } = {
  hero: Hero,
  holiday: HolidayBlock,
  agenda: Agenda,
  steps: Steps,
  facts: Facts,
  split: Split,
  rooms: Rooms,
  prose: Prose,
  rows: Rows,
  timeline: Timeline,
  news: News,
  docs: Docs,
  search: Search,
  books: Books,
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

