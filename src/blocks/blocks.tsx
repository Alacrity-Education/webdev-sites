import React from 'react'

import plants from '@content/plants.json'
import { OpenNow, PlantTable } from '@/components/live'
import { TrailMap } from '@/components/TrailMap'
import { A, Actions, Figure, Paras, Photo, Rich, Waymark } from '@/components/ui'
import { formatDate } from '@/site/dates'
import { getLegends, getNews, getTrails, pageHref, trailHref } from '@/site/content'
import { markName, num, t } from '@/site/strings'
import type { Img, Lang, LinkItem, NewsDoc, Trail } from '@/site/types'

type L = { lang: Lang }
type SectionProps = L & { id?: string; title?: string; intro?: string[]; tone?: 'pale'; actions?: LinkItem[]; children?: React.ReactNode }

/** Every block below the page head: one heading, an optional intro, its content, then links. */
const Section: React.FC<SectionProps> = ({ id, title, intro, tone, actions, lang, children }) => (
  <section className={tone ? `section ${tone}` : 'section'} id={id}>
    <div className="wrap">
      {title && <h2>{title}</h2>}
      {intro && <div className="intro"><Paras items={intro} lang={lang} /></div>}
      {children}
      <Actions items={actions} lang={lang} />
    </div>
  </section>
)

/** The whole massif in one panorama, with its two peaks named on the photo (positions in %). */
export const HomeHero: React.FC<L & { title: string; text: string; image: Img; actions: LinkItem[]; source: string; peaks: { x: number; y: number; name: string; alt: string }[] }> = ({ lang, title, text, image, actions, source, peaks }) => (
  <section className="hero">
    <div className="wrap hero-text">
      <h1>{title}</h1>
      <div>
        <p><Rich lang={lang} text={text} /></p>
        <Actions items={actions} lang={lang} />
      </div>
    </div>
    <div className="pano">
      <div className="pano-in">
        <Photo eager img={image} lang={lang} />
        {peaks.map((p) => (
          <p className="peak" key={p.name} style={{ left: `${p.x}%`, bottom: `${100 - p.y}%` }}>
            <span>{p.name} <b>{p.alt}</b></span>
          </p>
        ))}
      </div>
    </div>
    <p className="wrap pano-source"><Rich lang={lang} text={source} /></p>
  </section>
)

export const PageHead: React.FC<L & { title: string; lead?: string; links?: LinkItem[] }> = ({ lang, title, lead, links }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead"><Rich lang={lang} text={lead} /></p>}
      {links && (
        <nav aria-label={t(lang).onPage}>
          <ul className="toc">{links.map((l) => <li key={l.href}><A href={l.href} lang={lang}>{l.label}</A></li>)}</ul>
        </nav>
      )}
    </div>
  </div>
)

/** What to know before setting out: up to three columns, one of them with the live "open now" line. */
export const Plan: React.FC<SectionProps & { items: { title: string; big?: string; unit?: string; open?: boolean; text: string[]; link?: LinkItem }[] }> = ({ items, ...s }) => (
  <Section {...s}>
    <div className="cols cols-3">
      {items.map((it) => (
        <div className="plan" key={it.title}>
          <h3>{it.title}</h3>
          {it.big && <p className="big">{it.big} {it.unit && <span>{it.unit}</span>}</p>}
          {it.open && <OpenNow lang={s.lang} />}
          <Paras items={it.text} lang={s.lang} />
          {it.link && <p><A href={it.link.href} lang={s.lang}>{it.link.label}</A></p>}
        </div>
      ))}
    </div>
  </Section>
)

export const Prose: React.FC<SectionProps & { text: string[] }> = ({ text, ...s }) => (
  <Section {...s}><div className="prose"><Paras items={text} lang={s.lang} /></div></Section>
)

export const Split: React.FC<SectionProps & { text: string[]; image: Img; caption?: string; portrait?: boolean; flip?: boolean; open?: boolean }> = ({ id, title, tone, lang, text, image, caption, portrait, flip, open, actions }) => (
  <Section id={id} lang={lang} tone={tone}>
    <div className="split" data-flip={flip || undefined} data-portrait={portrait || undefined}>
      <div>
        <h2>{title}</h2>
        {open && <OpenNow lang={lang} />}
        <Paras items={text} lang={lang} />
        <Actions items={actions} lang={lang} />
      </div>
      <Figure caption={caption} img={image} lang={lang} sizes="(max-width: 800px) 100vw, 600px" />
    </div>
  </Section>
)

export const Facts: React.FC<SectionProps & { items: { label: string; value: string }[]; big?: boolean; note?: string }> = ({ items, big, note, ...s }) => (
  <Section {...s}>
    <dl className={big ? 'facts big' : 'facts'}>
      {items.map((f) => <div key={f.label}><dt>{f.label}</dt><dd><Rich lang={s.lang} text={f.value} /></dd></div>)}
    </dl>
    {note && <p className="note"><Rich lang={s.lang} text={note} /></p>}
  </Section>
)

export const Table: React.FC<SectionProps & { columns: string[]; rows: string[][]; note?: string[] }> = ({ columns, rows, note, ...s }) => (
  <Section {...s}>
    <table>
      <thead><tr>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.join()}>
            {r.map((c, i) => i
              ? <td data-label={columns[i]} key={i}><Rich lang={s.lang} text={c} /></td>
              : <th key={i} scope="row"><Rich lang={s.lang} text={c} /></th>)}
          </tr>
        ))}
      </tbody>
    </table>
    {note && <div className="note"><Paras items={note} lang={s.lang} /></div>}
  </Section>
)

const Links: React.FC<L & { items: LinkItem[] }> = ({ items, lang }) => (
  <ul className="docs">
    {items.map((d) => <li key={d.label + d.href}><A href={d.href} lang={lang}>{d.label}</A>{d.note && <span className="docs-note">{d.note}</span>}</li>)}
  </ul>
)

export const Documents: React.FC<SectionProps & { items: LinkItem[] }> = ({ items, ...s }) => (
  <Section {...s}><Links items={items} lang={s.lang} /></Section>
)

type Item = { id?: string; title: string; meta?: string; text?: string[]; points?: string[]; links?: LinkItem[]; image?: Img }
export const List: React.FC<SectionProps & { items: Item[]; cols?: 2 | 3 }> = ({ items, cols = 3, ...s }) => (
  <Section {...s}>
    <div className={`cols cols-${cols}`}>
      {items.map((it) => (
        <article id={it.id} key={it.title}>
          {it.image && <Figure img={it.image} lang={s.lang} sizes="(max-width: 700px) 100vw, 400px" />}
          <h3>{it.title}</h3>
          {it.meta && <p className="meta"><Rich lang={s.lang} text={it.meta} /></p>}
          <Paras items={it.text} lang={s.lang} />
          {it.points && <ul className="points">{it.points.map((p) => <li key={p}><Rich lang={s.lang} text={p} /></li>)}</ul>}
          {it.links && <Links items={it.links} lang={s.lang} />}
        </article>
      ))}
    </div>
  </Section>
)

/** What is allowed and what is not, side by side. */
export const Permit: React.FC<SectionProps & { yes: string[]; no: string[] }> = ({ yes, no, ...s }) => (
  <Section {...s}>
    <div className="permit">
      {([['yes', yes], ['no', no]] as const).map(([k, items]) => (
        <div key={k}>
          <h3>{t(s.lang)[k]}</h3>
          <ul className={k}>{items.map((x) => <li key={x}><Rich lang={s.lang} text={x} /></li>)}</ul>
        </div>
      ))}
    </div>
  </Section>
)

export const Gallery: React.FC<SectionProps & { images: Img[] }> = ({ images, ...s }) => (
  <Section {...s}>
    <div className="gallery">
      {images.map((m) => (
        <Figure caption={s.lang === 'ro' ? m.alt : m.altEn} img={m} key={m.id} lang={s.lang} link sizes="(max-width: 640px) 100vw, 380px" />
      ))}
    </div>
  </Section>
)

/** One picture that has to be read: a map or a certificate. */
export const MapImage: React.FC<SectionProps & { image: Img; caption?: string }> = ({ image, caption, ...s }) => (
  <Section {...s}><Figure caption={caption} className="map-image" img={image} lang={s.lang} link sizes="(max-width: 940px) 100vw, 900px" /></Section>
)

const TrailRow: React.FC<L & { tr: Trail }> = ({ tr, lang }) => (
  <li>
    <a data-t={tr.id} href={trailHref(tr.id, lang)}>
      <Waymark mark={tr.mark} size={44} />
      <span>
        <strong><b className="trail-no">{tr.id}</b> {tr.name[lang]}</strong>
        <span className="trail-facts">{num(tr.km, lang)} km · {tr.time[lang]} · ↑ {num(tr.up, lang)} m · <span className="sr">{t(lang).mark}: </span>{markName(tr.mark, lang)}</span>
      </span>
    </a>
  </li>
)

export const Trails = async (s: SectionProps) => {
  const trails = await getTrails()
  const groups = [...new Set(trails.map((x) => x.start))]
  return (
    <Section {...s}>
      <div className="explorer">
        <div className="trail-groups">
          {groups.map((g) => (
            <div key={g}>
              <h3>{t(s.lang).from[g]}</h3>
              <ul className="trail-list">{trails.filter((x) => x.start === g).map((tr) => <TrailRow key={tr.id} lang={s.lang} tr={tr} />)}</ul>
            </div>
          ))}
        </div>
        <TrailMap lang={s.lang} trails={trails} />
      </div>
    </Section>
  )
}

export const LegendTeaser = async ({ image, legend, ...s }: SectionProps & { image: Img; legend: string }) => {
  const all = await getLegends()
  const one = all.find((l) => l.key === legend)!
  const page = pageHref(s.lang === 'ro' ? 'legende' : 'legends', s.lang)
  return (
    <Section id={s.id} lang={s.lang} tone={s.tone}>
      <div className="split" data-flip data-portrait>
        <div>
          <h2>{s.title}</h2>
          <Paras items={s.intro} lang={s.lang} />
          <h3>{one.title[s.lang]}</h3>
          <p>{one.teaser[s.lang]}</p>
          {one.audio?.[s.lang] && <Audio label={`${t(s.lang).listen}: ${one.title[s.lang]}`} src={one.audio[s.lang]!} />}
          <ul className="inline-list">
            {all.filter((l) => l.key !== legend).map((l) => <li key={l.key}><a href={`${page}#${l.key}`}>{l.title[s.lang]}</a></li>)}
          </ul>
        </div>
        <Figure img={image} lang={s.lang} sizes="(max-width: 800px) 100vw, 480px" />
      </div>
    </Section>
  )
}

const Audio: React.FC<{ src: string; label: string }> = ({ src, label }) => <audio aria-label={label} controls preload="none" src={src} />

export const Legends = async (s: SectionProps) => (
  <Section {...s}>
    <div className="legends">
      {(await getLegends()).map((l) => (
        <article id={l.key} key={l.key}>
          <div>
            <h2>{l.title[s.lang]}</h2>
            <p>{l.teaser[s.lang]}</p>
            {l.audio?.[s.lang] && (
              <p className="audio"><span>{t(s.lang).listen}</span><Audio label={`${t(s.lang).listen}: ${l.title[s.lang]}`} src={l.audio[s.lang]!} /></p>
            )}
            <details>
              <summary>{t(s.lang).read}<span className="sr">: {l.title[s.lang]}</span></summary>
              <Paras items={l.text[s.lang]} lang={s.lang} />
            </details>
          </div>
          {l.photo && <Figure img={l.photo} lang={s.lang} sizes="(max-width: 800px) 100vw, 380px" />}
        </article>
      ))}
    </div>
  </Section>
)

const NewsRow: React.FC<L & { n: NewsDoc; short?: boolean }> = ({ n, short, lang }) => (
  <li>
    <time dateTime={n.date}>{formatDate(n.date, lang)}</time>
    <div>
      <A href={n.url} lang={lang}>{n.title[lang]}</A>
      {!short && n.text && <p><Rich lang={lang} text={n.text[lang]} /></p>}
    </div>
  </li>
)

export const News = async ({ limit, ...s }: SectionProps & { limit?: number }) => {
  const all = await getNews()
  if (limit) return <Section {...s}><ul className="news">{all.filter((n) => n.kind !== 'posturi').slice(0, limit).map((n) => <NewsRow key={n.id} lang={s.lang} n={n} short />)}</ul></Section>
  return (
    <Section {...s}>
      {(['parc', 'mediu', 'posturi'] as const).map((k) => (
        <div className="news-group" id={k} key={k}>
          <h2>{t(s.lang).kinds[k]}</h2>
          <ul className="news">{all.filter((n) => n.kind === k).map((n) => <NewsRow key={n.id} lang={s.lang} n={n} />)}</ul>
        </div>
      ))}
    </Section>
  )
}

export const Plants: React.FC<SectionProps> = (s) => (
  <Section {...s}>
    <PlantTable lang={s.lang} rows={plants.map((p) => [p.sci, p.pop || '–', p.cat[s.lang]])} />
  </Section>
)
