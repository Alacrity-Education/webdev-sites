/**
 * Every block a page can use. Fields are typed in src/lib/types.ts; a page lists its blocks in
 * content/pages/<lang>/<page>.json under `layout`, each with a `blockType` from the map at the bottom.
 */
import React from 'react'

import { Deadline, EventList } from '@/components/EventList'
import { Img } from '@/components/Img'
import { Body, Inline, Links, SmartLink, joined } from '@/components/Text'
import { getBooks, getCalls, getEvents, getOtherPosts, getPosts, getPublicDocs, getSite, postPaths } from '@/data'
import { BASE, LANGS, NEWS, T, formatDate, formatRange, type Lang } from '@/lib/i18n'
import type * as B from '@/lib/types'

type Props<K> = { b: K; lang: Lang }

const cls = (b: B.Block, extra = '') => `block${b.tone === 'tint' ? ' tint' : ''}${extra && ` ${extra}`}`
/** The value in the page's language, or the first one that exists with its language. */
const pick = <V,>(v: B.Loc<V>, lang: Lang): { value: V; lang: Lang } => {
  const l = v[lang] !== undefined ? lang : LANGS.find((x) => v[x] !== undefined)!
  return { value: v[l]!, lang: l }
}
const foreign = (l: Lang, lang: Lang) => (l === lang ? undefined : l)

/** Every section: heading, optional intro, content below. */
const Section = ({ b, lang, title, intro, children }: Props<B.Block> & { title: string; intro?: string; children: React.ReactNode }) => (
  <section className={cls(b)} id={b.id}>
    <div className="wrap">
      <h2>{joined(title)}</h2>
      {intro && <p className="intro"><Inline lang={lang} text={intro} /></p>}
      {children}
    </div>
  </section>
)

const Hero = ({ b, lang }: Props<B.HeroBlock>) => (
  <section className="hero">
    <div className="hero-text">
      <h1>{joined(b.title)}</h1>
      <p className="lead">{joined(b.text)}</p>
      <Links lang={lang} links={b.links} />
    </div>
    <figure>
      <Img lang={lang} media={b.image} priority />
      <figcaption>{joined(b.caption)}</figcaption>
    </figure>
  </section>
)

const Strip = ({ b, lang }: Props<B.StripBlock>) => (
  <section className="strip" id={b.id}>
    <ul className="wrap">
      {b.items.map((i) => (
        <li key={i.title}>
          <h2><SmartLink lang={lang} href={i.href}>{i.title}</SmartLink></h2>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </section>
)

const Split = ({ b, lang }: Props<B.SplitBlock>) => (
  <section className={cls(b, `split${b.flip ? ' flip' : ''}`)} id={b.id}>
    <div className="wrap">
      <figure>
        <Img lang={lang} media={b.image} whole={b.image.height > b.image.width} sizes="(max-width: 800px) 100vw, 45vw" />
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
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <ul className="cards">
      {b.items.map((c) => (
        <li key={c.title} id={c.id}><h3>{joined(c.title)}</h3><Body lang={lang} parts={c.body} /></li>
      ))}
    </ul>
  </Section>
)

const Rows = ({ b, lang }: Props<B.RowsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <dl className="rows">
      {b.items.map((r, i) => (
        <div key={i} id={r.id}><dt>{joined(r.key)}</dt><dd><Inline lang={lang} text={r.text} /></dd></div>
      ))}
    </dl>
    <Links lang={lang} links={b.links} />
  </Section>
)

const News = ({ b, lang }: Props<B.NewsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <ul className={b.limit ? 'cards three' : 'cards'}>
      {getPosts(lang).slice(0, b.limit).map((p) => (
        <li key={p.id}>
          {p.images[0] && <Img lang={lang} media={p.images[0]} sizes="(max-width: 640px) 100vw, 33vw" />}
          <p className="meta">{p.tagLabel}, {formatDate(p.date, lang)}</p>
          <h3><SmartLink lang={lang} href={`${NEWS[lang]}/${p.slug}`}>{joined(p.title)}</SmartLink></h3>
          <p>{joined(p.summary)}</p>
        </li>
      ))}
    </ul>
    {b.more && <Links lang={lang} links={[b.more]} />}
  </Section>
)

/** News that exists only in another language: not translated, but listed and linked. */
const Others = ({ b, lang }: Props<B.OthersBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <ul className="docs">
      {getOtherPosts(lang).slice(0, b.limit).map((p) => (
        <li key={p.id}>
          {/* The label is in the language of the news item. */}
          <a href={`${NEWS[p.lang]}/${p.slug}`} lang={p.lang} hrefLang={p.lang}>{joined(p.title)}</a>
          <span>
            {p.langs.map((l) => (l === p.lang
              ? <b key={l} className="lang-tag" lang={l}>{T[l].own}</b>
              : <a key={l} className="lang-tag" lang={l} hrefLang={l} href={postPaths(p.id)[l]}>{T[l].own}</a>))}
            {formatDate(p.date, lang)}
          </span>
        </li>
      ))}
    </ul>
  </Section>
)

const Docs = ({ b, lang }: Props<B.DocsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <ul className="docs">
      {b.items.map((d) => (
        <li key={d.href + d.label}><SmartLink lang={lang} href={d.href}>{d.label}</SmartLink>{d.note && <span>{joined(d.note)}</span>}</li>
      ))}
    </ul>
    <Links lang={lang} links={b.links} />
  </Section>
)

const Events = ({ b, lang }: Props<B.EventsBlock>) => {
  const rows = getEvents().map((e, i) => {
    const title = pick(e.title, lang)
    const paths = e.post ? postPaths(e.post) : (e.source ?? {})
    const to = pick(paths, lang)
    return {
      id: String(i),
      start: e.start,
      end: e.end ?? e.start,
      year: e.start.slice(0, 4),
      date: formatRange(e.start, e.end, lang) + (e.time ? `, ${e.time}` : ''),
      note: joined(`${pick(e.place, lang).value}${e.report ? '' : `${pick(e.place, lang).value.endsWith('.') ? '' : '.'} ${T[lang].announced}.`}`),
      report: e.report,
      lang: foreign(title.lang, lang),
      link: to.lang === lang
        ? <SmartLink lang={lang} href={to.value}>{joined(title.value)}</SmartLink>
        : <><a href={to.value} hrefLang={to.lang}>{joined(title.value)}</a> <span className="lang-tag" lang={to.lang}>{T[to.lang].own}</span></>,
    }
  })
  return <section className={cls(b)} id={b.id}><div className="wrap"><EventList rows={rows} lang={lang} /></div></section>
}

const Calls = ({ b, lang }: Props<B.CallsBlock>) => {
  const t = T[lang]
  return (
    <Section b={b} lang={lang} title={b.title} intro={b.intro}>
      <ul className="cards calls">
        {getCalls().map((c) => {
          const title = pick(c.title, lang)
          const to = pick(c.href, lang)
          return (
            <li key={title.value} lang={foreign(title.lang, lang)}>
              <Deadline date={c.deadline} lang={lang} />
              <h3>
                {to.lang === lang ? <SmartLink lang={lang} href={to.value}>{joined(title.value)}</SmartLink> : <a href={to.value} hrefLang={to.lang}>{joined(title.value)}</a>}
              </h3>
              {to.lang !== lang && <p className="lang-tag" lang={lang}>{T[lang].notIn[to.lang]}</p>}
              <dl>
                <dt lang={lang}>{t.deadline}</dt>
                <dd lang={lang}>{formatDate(c.deadline, lang)}{c.deadlineNote && pick(c.deadlineNote, lang).value}</dd>
                <dt lang={lang}>{t.who}</dt>
                <dd>{joined(pick(c.who, lang).value)}</dd>
                {c.prizes && <><dt lang={lang}>{t.prizes}</dt><dd>{joined(pick(c.prizes, lang).value)}</dd></>}
              </dl>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

const Books = ({ b, lang }: Props<B.BooksBlock>) => {
  const t = T[lang]
  return (
    <Section b={b} lang={lang} title={b.title} intro={b.intro}>
      <ul className="books">
        {getBooks().filter((k) => k.group === b.group && k.title[lang]).map((k) => (
          <li key={k.title[lang]}>
            {k.cover
              // eslint-disable-next-line @next/next/no-img-element -- linked cover
              ? <img src={k.cover.url} width={k.cover.width} height={k.cover.height} alt="" loading="lazy" />
              : <span className="no-cover" aria-hidden="true" />}
            <div>
              <h3>{joined(k.title[lang]!)}</h3>
              <p className="meta">{[k.author, k.publisher[lang], k.year].filter(Boolean).join(', ')}</p>
              <p><Inline lang={lang} text={k.text[lang]!} /></p>
              {k.price?.[lang] && <p className="price">{t.price}: {k.price[lang]}{k.soldOut && ` (${t.soldOut})`}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

const OFFICIAL = 'https://www.kultkov.ro'
const PublicDocs = ({ b, lang }: Props<B.PublicDocsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <ul className="docs">
      {getPublicDocs().filter((d) => d.kind === b.kind).map((d) => {
        const page = pick(d.page, lang)
        return (
          <li key={d.date + page.value}>
            <SmartLink lang={lang} href={`${OFFICIAL}/index-akt.php?akt=show&cm=${page.value}&poz=0&lang=${page.lang}`}>{pick(d.title, lang).value}</SmartLink>
            <span>
              {page.lang !== lang && <b className="lang-tag">{T[page.lang].own}</b>}
              {d.files?.map((f, i) => <SmartLink key={f} lang={lang} href={`${OFFICIAL}/file_upp/${f}`}>{`PDF${d.files!.length > 1 ? ` ${i + 1}` : ''}`}</SmartLink>)}
              {formatDate(d.date, lang)}
            </span>
          </li>
        )
      })}
    </ul>
  </Section>
)

const Names = ({ b, lang }: Props<B.NamesBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <div className="names">
      {b.groups.map((g) => (
        <details key={g.title}>
          <summary>{g.title} <span>({g.items.length})</span></summary>
          <ul>{g.items.map(([name, place]) => <li key={name + place}>{joined(name)} <span>{place}</span></li>)}</ul>
        </details>
      ))}
    </div>
    <Links lang={lang} links={b.links} />
  </Section>
)

const Versions = ({ b, lang }: Props<B.VersionsBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    <dl className="rows">
      {getSite(lang).versions.map((v) => (
        <div key={v.lang}>
          <dt>{v.lang === lang ? T[v.lang].own : <a href={BASE[v.lang] || '/'} lang={v.lang} hrefLang={v.lang}>{T[v.lang].own}</a>}</dt>
          <dd>{v.text}</dd>
        </div>
      ))}
    </dl>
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
  strip: Strip,
  split: Split,
  prose: Prose,
  cards: Cards,
  rows: Rows,
  news: News,
  others: Others,
  docs: Docs,
  events: Events,
  calls: Calls,
  books: Books,
  publicDocs: PublicDocs,
  names: Names,
  versions: Versions,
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
