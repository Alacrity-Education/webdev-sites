/**
 * Every block a page can use. Fields are typed in src/lib/types.ts; a page lists its blocks in
 * content/pages/<lang>/<page>.json under `layout`, each with a `blockType` from the map at the bottom.
 */
import React from 'react'

import { Img } from '@/components/Img'
import { Body, Inline, Links, SmartLink, joined } from '@/components/Text'
import { getArchive, getPosts, getTopLists } from '@/data'
import { NEWS, T, formatDate, formatDay, type Lang } from '@/lib/i18n'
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
    <Img lang={lang} media={b.image} sizes="(max-width: 800px) 133vw, 100vw" priority />
    <div className="wrap">
      <div className="hero-text">
        <h1>{b.title}</h1>
        <p className="lead">{joined(b.text)}</p>
        <Links lang={lang} links={b.links} />
      </div>
    </div>
  </section>
)

const Strip = ({ b, lang }: Props<B.StripBlock>) => (
  <section className="strip" id={b.id}>
    <ul className="wrap">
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
    <ul className="cards">
      {b.items.map((c) => (
        <li key={c.title} id={c.id}><h3>{c.title}</h3><Body lang={lang} parts={c.body} /></li>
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

/** The books of one monthly list, next to the library's own poster. */
const TopList = ({ list, lang, level: H }: { list: B.TopList; lang: Lang; level: 'h2' | 'h3' }) => (
  <div className="top" id={list.id}>
    {/* eslint-disable-next-line @next/next/no-img-element -- linked poster */}
    <img src={list.poster.replace('/s0/', '/w500-rw/').replace(/=s0$/, '=w500-rw')} alt="" width="800" height="1600" loading="lazy" />
    <div>
      <H>{list.label[lang]}</H>
      <ul>
        {list.books.map(([author, title]) => <li key={title}><cite>{title}</cite> <span>{author}</span></li>)}
      </ul>
      <p className="meta"><SmartLink lang={lang} href={list.source}>{T[lang].poster}</SmartLink></p>
    </div>
  </div>
)

const Top = ({ b, lang }: Props<B.TopBlock>) => (
  <Section b={b} lang={lang} title={b.title} intro={b.intro}>
    {getTopLists().slice(0, b.latest ? 1 : undefined).map((l) => <TopList key={l.id} list={l} lang={lang} level="h3" />)}
    {b.more && <Links lang={lang} links={[b.more]} />}
  </Section>
)

const BLOG = 'https://bibliotecasacueni.blogspot.com'
const Archive = ({ b, lang }: Props<B.ArchiveBlock>) => {
  const posts = getArchive().filter((p) => b.only !== 'top' || /top\s*10/i.test(p.title))
  const years = [...new Set(posts.map((p) => p.date.slice(0, 4)))]
  return (
    <Section b={b} lang={lang} title={b.title} intro={b.intro}>
      <div className="years">
        {years.map((year, i) => {
          const list = posts.filter((p) => p.date.startsWith(year))
          return (
            <details key={year} open={i === 0}>
              <summary>{year} <span>{T[lang].posts(list.length)}</span></summary>
              <ul className="docs">
                {list.map((p) => (
                  <li key={p.path}>
                    <SmartLink lang={lang} href={BLOG + p.path}>{p.title || T[lang].untitled}</SmartLink>
                    <span>{formatDay(p.date, lang)}</span>
                  </li>
                ))}
              </ul>
            </details>
          )
        })}
      </div>
    </Section>
  )
}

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
  docs: Docs,
  top: Top,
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
