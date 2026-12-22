/**
 * Every block a page can use. Fields are typed in src/lib/types.ts; a page lists its blocks in
 * content/pages/<lang>/<page>.json under `layout`, each with a `blockType` from the map at the bottom.
 */
import React from 'react'

import { Img } from '@/components/Img'
import { OpenNow, Seasons, Status } from '@/components/Live'
import { Body, Inline, Links, SmartLink, joined } from '@/components/Text'
import { getArchive, getExhibitions, getMuseum, pagePaths } from '@/data'
import { T, formatRange, type Lang } from '@/lib/i18n'
import type * as B from '@/lib/types'

type Props<K> = { b: K; lang: Lang }

const cls = (b: B.Block, extra = '') => `block${b.tone === 'tint' ? ' tint' : ''}${extra && ` ${extra}`}`

/** Every section: heading, optional intro, content below. */
const Section = ({ b, lang, title, intro, links, children }: Props<B.Block> & { title?: string; intro?: string; links?: B.LinkItem[]; children: React.ReactNode }) => (
  <section className={cls(b)} id={b.id}>
    <div className="wrap">
      {title && <h2>{joined(title)}</h2>}
      {intro && <p className="intro"><Inline lang={lang} text={intro} /></p>}
      {children}
      <Links lang={lang} links={links} />
    </div>
  </section>
)

const Hero = ({ b, lang }: Props<B.HeroBlock>) => (
  <section className="hero">
    <Img lang={lang} media={b.image} sizes="(max-width: 800px) 180vw, 100vw" priority />
    <div className="wrap">
      <div className="hero-text">
        <h1>{joined(b.title)}</h1>
        <p className="lead">{joined(b.text)}</p>
        <Links lang={lang} links={b.links} />
      </div>
    </div>
  </section>
)

const Strip = ({ b, lang }: Props<B.StripBlock>) => {
  const { seasons, closed } = getMuseum()
  return (
    <section className="strip" id={b.id}>
      <ul className="wrap">
        <li>
          <h2>{b.hours.title}</h2>
          <OpenNow seasons={seasons} lang={lang} fallback={closed[lang]} />
          <p><SmartLink lang={lang} href={b.hours.link.href}>{b.hours.link.label}</SmartLink></p>
        </li>
        {b.items.map((i) => (
          <li key={i.title}>
            <h2>{i.title}</h2>
            <p><Inline lang={lang} text={i.text} /></p>
            {i.link && <p><SmartLink lang={lang} href={i.link.href}>{i.link.label}</SmartLink></p>}
          </li>
        ))}
      </ul>
    </section>
  )
}

const Exhibitions = ({ b, lang }: Props<B.ExhibitionsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro} links={b.links}>
    <ul className="shows">
      {getExhibitions().map((e) => (
        <li key={e.key}>
          <Img lang={lang} media={e.poster} sizes="(max-width: 700px) 100vw, 26rem" />
          <Status start={e.start} end={e.end} lang={lang} />
          <h3><SmartLink lang={lang} href={pagePaths(e.key)[lang]}>{e.title[lang]}</SmartLink></h3>
          <p>{joined(e.summary[lang])}</p>
          <p className="meta">{joined(formatRange(e.start, e.end, lang))}<br />{joined(e.place[lang])}</p>
        </li>
      ))}
    </ul>
  </Section>
)

const Exhibition = ({ b, lang }: Props<B.ExhibitionBlock>) => {
  const e = getExhibitions().find((x) => x.key === b.key)
  if (!e) throw new Error(`content/globals/exhibitions.json: there is no exhibition "${b.key}"`)
  const t = T[lang]
  return (
    <section className={cls(b, 'show')}>
      <div className="wrap">
        <aside>
          <Img lang={lang} media={e.poster} sizes="(max-width: 800px) 100vw, 24rem" priority />
          <Status start={e.start} end={e.end} lang={lang} />
          <dl className="facts">
            <div><dt>{t.dates}</dt><dd>{joined(formatRange(e.start, e.end, lang))}</dd></div>
            <div><dt>{t.place}</dt><dd>{joined(e.place[lang])}</dd></div>
            {e.hours && <div><dt>{t.hours}</dt><dd><Inline lang={lang} text={e.hours[lang]} /></dd></div>}
          </dl>
          <Links lang={lang} links={b.links} />
        </aside>
        <div>
          <div className="prose"><Body lang={lang} parts={b.body} /></div>
          {b.photo && <figure><Img lang={lang} media={b.photo} /><figcaption>{b.photo.alt[lang]}</figcaption></figure>}
        </div>
      </div>
    </section>
  )
}

const Split = ({ b, lang }: Props<B.SplitBlock>) => (
  <section className={cls(b, `split${b.flip ? ' flip' : ''}`)} id={b.id}>
    <div className="wrap">
      <figure>
        <Img lang={lang} media={b.image} sizes="(max-width: 800px) 100vw, 45vw" />
        {b.caption && <figcaption>{joined(b.caption)}</figcaption>}
      </figure>
      <div className="prose">
        <h2>{joined(b.title)}</h2>
        <Body lang={lang} parts={b.body} />
        <Links lang={lang} links={b.links} />
      </div>
    </div>
  </section>
)

const Prose = ({ b, lang }: Props<B.ProseBlock>) => (
  <Section b={b} lang={lang} title={b.title}>
    <div className="prose"><Body lang={lang} parts={b.body} /><Links lang={lang} links={b.links} /></div>
  </Section>
)

const Cards = ({ b, lang }: Props<B.CardsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro} links={b.links}>
    <ul className="cards">
      {b.items.map((c) => (
        <li key={c.title} id={c.id}>
          {c.image && <Img lang={lang} media={c.image} sizes="(max-width: 640px) 100vw, 26rem" />}
          {React.createElement(b.title ? 'h3' : 'h2', { className: 'card-title' }, c.href ? <SmartLink lang={lang} href={c.href}>{c.title}</SmartLink> : joined(c.title))}
          <Body lang={lang} parts={c.body} />
          {c.more && <p className="more"><SmartLink lang={lang} href={c.more.href}>{c.more.label}</SmartLink></p>}
        </li>
      ))}
    </ul>
  </Section>
)

const Rows = ({ b, lang }: Props<B.RowsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro} links={b.links}>
    <dl className="rows">
      {b.items.map((r, i) => (
        <div key={i}>
          <dt>{joined(r.key)}</dt>
          {[r.text].flat().map((t) => <dd key={t}><Inline lang={lang} text={t} /></dd>)}
        </div>
      ))}
    </dl>
  </Section>
)

const Docs = ({ b, lang }: Props<B.DocsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro} links={b.links}>
    <ul className="docs">
      {b.items.map((d) => (
        <li key={d.label + d.href}>
          {d.href ? <SmartLink lang={lang} href={d.href}>{d.label}</SmartLink> : <b>{joined(d.label)}</b>}
          {d.note && <span>{joined(d.note)}</span>}
        </li>
      ))}
    </ul>
  </Section>
)

const Hours = ({ b, lang }: Props<B.HoursBlock>) => {
  const { seasons, closed } = getMuseum()
  return (
    <Section b={b} lang={lang} title={b.title} intro={b.intro}>
      <OpenNow seasons={seasons} lang={lang} fallback={closed[lang]} />
      <Seasons seasons={seasons} lang={lang} />
      <p className="under"><strong>{closed[lang]}</strong></p>
      {b.note && <p className="under"><Inline lang={lang} text={b.note} /></p>}
    </Section>
  )
}

const Prices = ({ items, lang }: { items: B.Museum['tickets']; lang: Lang }) => (
  <dl className="prices">
    {items.map((i) => <div key={i.label.hu}><dt>{joined(i.label[lang])}</dt><dd>{i.price[lang]}</dd></div>)}
  </dl>
)
const Tickets = ({ b, lang }: Props<B.TicketsBlock>) => {
  const { tickets, extras } = getMuseum()
  return (
    <Section b={b} lang={lang} title={b.title} intro={b.intro}>
      <div className="two">
        <Prices items={tickets} lang={lang} />
        <div><h3>{b.extras}</h3><Prices items={extras} lang={lang} /></div>
      </div>
      {b.note && <div className="prose"><Body lang={lang} parts={b.note} /></div>}
    </Section>
  )
}

const Places = ({ b, lang }: Props<B.PlacesBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <ul className="cards places">
      {getMuseum().places.map((p) => (
        <li key={p.id} id={p.id}>
          <h3>{p.name[lang]}</h3>
          <p>{joined(p.address[lang])}</p>
          {p.note && <p>{joined(p.note[lang])}</p>}
          {p.phone && <p><a href={`tel:${p.phone.replace(/[^+\d]/g, '')}`}>{p.phone}</a></p>}
          {p.email && <p><a href={`mailto:${p.email}`}>{p.email}</a></p>}
          {p.map && <p className="more"><SmartLink lang={lang} href={p.map}>{b.map}</SmartLink></p>}
        </li>
      ))}
    </ul>
  </Section>
)

const Gallery = ({ b, lang }: Props<B.GalleryBlock>) => (
  <Section b={b} lang={lang} title={b.title}>
    <ul className="gallery">
      {b.images.map((m) => <li key={m.id}><Img lang={lang} media={m} sizes="(max-width: 700px) 100vw, 33vw" /></li>)}
    </ul>
  </Section>
)

const FIRST = 24
const Archive = ({ b, lang }: Props<B.ArchiveBlock>) => {
  const all = getArchive(b.list)
  const list = (items: B.LinkItem[]) => (
    <ul className="titles">
      {items.map((i) => <li key={i.href}><SmartLink lang={lang} href={i.href}>{i.label}</SmartLink></li>)}
    </ul>
  )
  return (
    <Section b={b} lang={lang} title={b.title} intro={b.intro} links={b.links}>
      {list(all.slice(0, FIRST))}
      {all.length > FIRST && <details><summary>{T[lang].showAll(all.length - FIRST)}</summary>{list(all.slice(FIRST))}</details>}
    </Section>
  )
}

const Placeholder = ({ b, lang }: Props<B.PlaceholderBlock>) => (
  <aside className="block" id={b.id}>
    <div className="wrap">
      <div className="missing">
        <p><strong>{T[lang].missing}</strong></p>
        <ul>{b.items.map((i) => <li key={i}><Inline lang={lang} text={i} /></li>)}</ul>
      </div>
    </div>
  </aside>
)

type Block<K> = (props: Props<K>) => React.ReactNode
const MAP: { [K in B.Block['blockType']]: Block<Extract<B.Block, { blockType: K }>> } = {
  hero: Hero,
  strip: Strip,
  exhibitions: Exhibitions,
  exhibition: Exhibition,
  split: Split,
  prose: Prose,
  cards: Cards,
  rows: Rows,
  docs: Docs,
  hours: Hours,
  tickets: Tickets,
  places: Places,
  gallery: Gallery,
  archive: Archive,
  placeholder: Placeholder,
}

export const Blocks = ({ blocks, lang }: { blocks: B.Block[]; lang: Lang }) => (
  <>
    {blocks.map((b, i) => {
      const Block = MAP[b.blockType] as Block<B.Block> | undefined
      if (!Block) throw new Error(`content: unknown blockType "${b.blockType}"`)
      return <Block key={i} b={b} lang={lang} />
    })}
  </>
)
