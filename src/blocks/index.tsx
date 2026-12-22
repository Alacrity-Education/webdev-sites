/**
 * Every block a page can use. Fields are typed in src/lib/types.ts; a page lists its blocks in
 * content/pages/<lang>/<page>.json under `layout`, each with a `blockType` from the map at the bottom.
 */
import React from 'react'

import { Catalog } from '@/components/Catalog'
import { Img } from '@/components/Img'
import { Holidays, OpenNow, Upcoming, Week } from '@/components/Live'
import { Body, Inline, Links, SmartLink, joined } from '@/components/Text'
import { getEvents, getHours, getPosts } from '@/data'
import { span } from '@/lib/dates'
import { NEWS, T, formatDate, type Lang } from '@/lib/i18n'
import type * as B from '@/lib/types'

type Props<K> = { b: K; lang: Lang }

const cls = (b: B.Block, extra = '') => `block${b.tone === 'tint' ? ' tint' : ''}${extra && ` ${extra}`}`

/** Every section: heading, optional intro, content below. */
const Section = ({ b, lang, title, intro, children }: Props<B.Block> & { title: string; intro?: string; children: React.ReactNode }) => (
  <section className={cls(b)} id={b.id}>
    <div className="wrap">
      <h2>{title}</h2>
      {intro && <p className="intro"><Inline lang={lang} text={intro} /></p>}
      {children}
    </div>
  </section>
)

const Hero = ({ b, lang }: Props<B.HeroBlock>) => (
  <section className="hero">
    <div className="hero-text">
      <h1>{b.title}</h1>
      <p className="lead">{joined(b.text)}</p>
      <OpenNow hours={getHours()} lang={lang} />
      <Catalog lang={lang} id="hero" />
    </div>
    <Img lang={lang} media={b.image} sizes="(max-width: 900px) 100vw, 60vw" priority />
  </section>
)

const HoursBlock = ({ b, lang }: Props<B.HoursBlock>) => {
  const hours = getHours()
  return (
    <Section b={b} lang={lang} title={b.title} intro={b.intro}>
      <div className="hours">
        <Holidays hours={hours} lang={lang} title={b.holidayTitle} note={<Inline lang={lang} text={b.holidayNote} />} />
        <Week hours={hours} lang={lang} title={b.weekTitle} note={<Inline lang={lang} text={b.weekNote} />} />
      </div>
      {b.sections && (
        <div className="by-section" id="sectii">
          <h3>{b.sections.title}</h3>
          <table>
            <thead><tr><th scope="col">{T[lang].section}</th><th scope="col">{T[lang].floor}</th><th scope="col">{T[lang].usual}</th></tr></thead>
            <tbody>
              {hours.sections.map((s) => (
                <tr key={s.id}><th scope="row"><a href={`${lang === 'ro' ? '/sectii' : '/hu/reszlegek'}#${s.id}`}>{s.name[lang]}</a></th><td>{s.floor[lang]}</td><td>{span(s.hours, lang)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="note"><Inline lang={lang} text={b.sections.note} /></p>
        </div>
      )}
      <Links lang={lang} links={b.links} />
    </Section>
  )
}

const CatalogBlock = ({ b, lang }: Props<B.CatalogBlock>) => (
  <Section b={b} lang={lang} title={b.title}>
    <div className="prose"><Body lang={lang} parts={b.body} /></div>
    <Catalog lang={lang} id="cat" />
  </Section>
)

const Events = ({ b, lang }: Props<B.EventsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <Upcoming
      none={<Inline lang={lang} text={b.none} />}
      items={getEvents().map((e) => ({
        date: e.date,
        node: (
          <>
            {e.image && <Img lang={lang} media={e.image} sizes="14rem" />}
            <div>
              <p className="when">{T[lang].eventAt(formatDate(e.date, lang), e.time)}</p>
              <h3>{e[lang].title}</h3>
              <p>{joined(e[lang].text)}</p>
              <p><SmartLink lang={lang} href={e.source}>{T[lang].details}</SmartLink></p>
            </div>
          </>
        ),
      }))}
    />
    {b.body && <div className="prose after"><Body lang={lang} parts={b.body} /></div>}
    {b.more && <Links lang={lang} links={[b.more]} />}
  </Section>
)

const Facts = ({ b, lang }: Props<B.FactsBlock>) => (
  <Section b={b} lang={lang} title={b.title}>
    <ul className="facts">{b.items.map((f) => <li key={f.label}><strong>{f.value}</strong> {f.label}</li>)}</ul>
    <p className="note"><Inline lang={lang} text={b.source} /></p>
  </Section>
)

const Split = ({ b, lang }: Props<B.SplitBlock>) => (
  <section className={cls(b, `split${b.flip ? ' flip' : ''}`)} id={b.id}>
    <div className="wrap">
      <figure>
        <Img lang={lang} media={b.image} sizes="(max-width: 800px) 100vw, 45vw" />
        {b.caption && <figcaption>{b.caption}</figcaption>}
      </figure>
      <div className="prose">
        <h2>{b.title}</h2>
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
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <ul className="cards" data-n={b.items.length}>
      {b.items.map((c) => (
        <li key={c.title} id={c.id} className={c.contain ? 'contain' : undefined}>
          {c.image && <Img lang={lang} media={c.image} sizes="(max-width: 640px) 100vw, 33vw" />}
          <h3>{c.title}</h3>
          <Body lang={lang} parts={c.body} />
          {c.link && <p className="go"><SmartLink lang={lang} href={c.link.href}>{c.link.label}</SmartLink></p>}
        </li>
      ))}
    </ul>
  </Section>
)

const Rows = ({ b, lang }: Props<B.RowsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <dl className="rows">
      {b.items.map((r, i) => (
        <div key={i}><dt>{r.key}</dt><dd><Inline lang={lang} text={r.text} /></dd></div>
      ))}
    </dl>
    <Links lang={lang} links={b.links} />
  </Section>
)

const News = ({ b, lang }: Props<B.NewsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <ul className="cards news">
      {getPosts(lang).filter((p) => !b.tag || p.tag === b.tag).slice(0, b.limit).map((p) => (
        <li key={p.id}>
          <Img lang={lang} media={p.images[0]!} sizes="(max-width: 640px) 100vw, 33vw" />
          <p className="meta">{p.tagLabel}, {formatDate(p.publishedAt, lang)}</p>
          <h3><SmartLink lang={lang} href={`${NEWS[lang]}/${p.slug}`}>{p.title}</SmartLink></h3>
          <p>{joined(p.summary)}</p>
        </li>
      ))}
    </ul>
    {b.more && <Links lang={lang} links={[b.more]} />}
  </Section>
)

const Docs = ({ b, lang }: Props<B.DocsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <ul className="docs">
      {b.items.map((d) => (
        <li key={d.href}><SmartLink lang={lang} href={d.href}>{d.label}</SmartLink>{d.note && <span>{d.note}</span>}</li>
      ))}
    </ul>
  </Section>
)

const Placeholder = ({ b, lang }: Props<B.PlaceholderBlock>) => (
  <aside className="block" id={b.id}>
    <div className="wrap"><p className="missing"><strong>{T[lang].missing}</strong> <Inline lang={lang} text={b.text} /></p></div>
  </aside>
)

type Block<K> = (props: Props<K>) => React.ReactNode
const MAP: { [K in B.Block['blockType']]: Block<Extract<B.Block, { blockType: K }>> } = {
  hero: Hero,
  hours: HoursBlock,
  catalog: CatalogBlock,
  events: Events,
  facts: Facts,
  split: Split,
  prose: Prose,
  cards: Cards,
  rows: Rows,
  news: News,
  docs: Docs,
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
