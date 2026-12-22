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

/** Every section: heading, optional intro, content below. */
const Section = ({ b, className, title, intro, children }: { b: T.Block; className?: string; title: string; intro?: string; children: React.ReactNode }) => (
  <section className={`block${b.tone === 'grey' ? ' grey' : ''}${className ? ` ${className}` : ''}`} id={b.id}>
    <div className="wrap">
      <h2>{title}</h2>
      {intro && <p className="intro"><Inline text={intro} /></p>}
      {children}
    </div>
  </section>
)

const Hero = (b: T.HeroBlock) => (
  <section className="hero">
    <Img media={b.image} sizes="100vw" priority />
    <div className="wrap">
      <h1>{b.title}</h1>
      <p className="lead">{b.text}</p>
      <CatalogForm catalog={getSite().catalog} id="cauta-acasa" />
    </div>
  </section>
)

const Quick = (b: T.QuickBlock) => {
  const { hours, contact } = getSite()
  return (
    <section className="block quick" id={b.id}>
      <div className="wrap">
        <h2 className="sr">Pe scurt</h2>
        <ul className="cards">
          <li className="brick">
            <h3>Program</h3>
            <OpenNow hours={hours} />
            <WeekHours hours={hours} />
            <Links links={[{ label: 'Program și contact', href: '/contact' }]} />
          </li>
          <li>
            <h3>{b.permit.title}</h3>
            <Body parts={b.permit.body} />
            <Links links={[b.permit.link]} />
          </li>
          <li>
            <h3>Unde ne găsești</h3>
            <address>{contact.street}<br />{contact.city}</address>
            <p><a href={`tel:${contact.phones[0]!.tel}`}>{contact.phones[0]!.number}</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <Links links={[{ label: 'Deschide în Google Maps', href: contact.map }]} />
          </li>
        </ul>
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
  <Section b={b} title={b.title} intro={b.intro}>
    <AgendaList items={getAgenda()} today={nowInRomania().ymd} show={b.show} />
    {b.more && <Links links={[b.more]} />}
  </Section>
)

const Steps = (b: T.StepsBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <ol className="cards">
      {b.steps.map((s, i) => (
        <li key={s.title}>
          <h3>{i + 1}. {s.title}</h3>
          <p><Inline text={s.text} /></p>
        </li>
      ))}
    </ol>
    {b.more && <Links links={[b.more]} />}
  </Section>
)

const Facts = (b: T.FactsBlock) => (
  <Section b={b} title={b.title}>
    <ul className="cards facts">
      {b.items.map((f) => (
        <li key={f.unit + f.value} className="brick">
          <h3><b>{f.value}</b> {f.unit}</h3>
          <p><Inline text={f.text} /></p>
        </li>
      ))}
    </ul>
  </Section>
)

const Split = (b: T.SplitBlock) => (
  <section className={`block split${b.tone === 'grey' ? ' grey' : ''}${b.flip ? ' flip' : ''}`} id={b.id}>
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
  <Section b={b} title={b.title} intro={b.intro}>
    <ul className="cards">
      {b.items.map((r) => (
        <li key={r.title}>
          <Img media={r.image} sizes="(max-width: 700px) 100vw, 33vw" />
          <h3>{r.href ? <SmartLink href={r.href}>{r.title}</SmartLink> : r.title}</h3>
          <p><Inline text={r.text} /></p>
        </li>
      ))}
    </ul>
  </Section>
)

const Prose = (b: T.ProseBlock) => (
  <Section b={b} title={b.title}>
    <div className="prose"><Body parts={b.body} /><Links links={b.links} /></div>
  </Section>
)

const Rows = (b: T.RowsBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <ul className="cards pairs">
      {b.items.map((r) => (
        <li key={r.title} id={r.id}>
          <h3>{r.title}</h3>
          {r.meta && <p className="meta">{r.meta}</p>}
          <p><Inline text={r.text} /></p>
          {r.links?.map((l) => <p key={l.href}><SmartLink href={l.href}>{l.label}</SmartLink></p>)}
        </li>
      ))}
    </ul>
  </Section>
)

const Timeline = (b: T.TimelineBlock) => (
  <Section b={b} title={b.title}>
    <ol className="timeline">
      {b.items.map((t) => (
        <li key={t.year}><b>{t.year}</b><p><Inline text={t.text} /></p></li>
      ))}
    </ol>
  </Section>
)

const News = (b: T.NewsBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <ul className="cards pairs">
      {getPosts().filter((p) => !b.skip?.includes(p.kind)).slice(0, b.limit).map((p) => (
        <li key={p.slug}>
          <h3><SmartLink href={`/noutati/${p.slug}`}>{p.title}</SmartLink></h3>
          <p>{p.summary}</p>
          <p className="meta">{p.kind} · publicat {formatDate(p.publishedAt)}</p>
        </li>
      ))}
    </ul>
    {b.more && <Links links={[b.more]} />}
  </Section>
)

const Docs = (b: T.DocsBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <ul className="docs">
      {b.items.map((d) => (
        <li key={d.href}><SmartLink href={d.href}>{d.label}</SmartLink>{d.date && <span>{d.date}</span>}</li>
      ))}
    </ul>
  </Section>
)

const Search = (b: T.SearchBlock) => (
  <Section b={b} title={b.title} intro={b.text}>
    <CatalogForm catalog={getSite().catalog} id="cauta-catalog" />
  </Section>
)

const Books = (b: T.BooksBlock) => (
  <Section b={b} title={b.title} intro={b.intro}>
    <ol className="books">
      {b.items.map((x) => <li key={x.title}><cite>{x.title}</cite><span>{x.author}</span></li>)}
    </ol>
  </Section>
)

const Contact = (b: T.ContactBlock) => {
  const { contact, hours } = getSite()
  return (
    <section className="block" id={b.id}>
      <div className="wrap">
        <ul className="cards">
          <li className="brick" id="program">
            <h2>Program cu publicul</h2>
            <OpenNow hours={hours} />
            <WeekHours hours={hours} />
            <p>Sâmbăta și duminica nu este anunțat program cu publicul.</p>
          </li>
          <li>
            <h2>Adresă</h2>
            <address>{contact.street}<br />{contact.city}</address>
            <Links links={[{ label: 'Deschide în Google Maps', href: contact.map }]} />
          </li>
          <li>
            <h2>Telefon și e-mail</h2>
            <dl className="phones">
              {contact.phones.map((p) => (
                <div key={p.tel}><dt>{p.label}</dt><dd><a href={`tel:${p.tel}`}>{p.number}</a></dd></div>
              ))}
              <div><dt>E-mail</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            </dl>
            <p>La solicitările trimise prin e-mail, biblioteca răspunde în 3 zile lucrătoare.</p>
          </li>
        </ul>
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
  quick: Quick,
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

