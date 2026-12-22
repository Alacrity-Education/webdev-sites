import type { ReactNode } from 'react'

import type { Bars, Block, Doc, Event, Fee, Img, Link, Specimen, Topic } from '@/site/data'
import { formatRange } from '@/site/dates'

export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} className={className}>
    {children}
    <span aria-hidden="true" className="ext">&nbsp;↗</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)
export const A = ({ l, className }: { l: Link; className?: string }) =>
  l.external ? <Ext href={l.href} className={className}>{l.label}</Ext> : <a href={l.href} className={className}>{l.label}</a>

export const Photo = ({ img, eager, sizes, alt }: { img: Img; eager?: boolean; sizes?: string; alt?: string }) => {
  const srcset = img.srcset ?? img.variants?.map((v) => `${v.url} ${v.width}w`).join(', ')
  return (
    <img
      src={img.url}
      srcSet={srcset}
      sizes={srcset ? sizes : undefined}
      alt={alt ?? img.alt}
      width={img.width}
      height={img.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      style={img.focus ? { objectPosition: img.focus } : undefined}
    />
  )
}

export const PageHead = ({ title, lead, up, children }: { title: string; lead?: string; up?: Link; children?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      {up && <p className="crumb"><a href={up.href}>{up.label}</a></p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  </div>
)

/** Loc marcat pentru ce nu este publicat și trebuie completat sau lămurit de muzeu. */
export const Missing = ({ children }: { children: ReactNode }) => (
  <div className="missing" role="note">
    <strong>De completat de muzeu</strong>
    <div>{children}</div>
  </div>
)

/** Hexagonul de pe soclurile din vitrine: poartă numărul vitrinei. */
export const Hex = ({ children, small }: { children: ReactNode; small?: boolean }) => <span className={small ? 'hex hex-small' : 'hex'}>{children}</span>

/** Un singur fel de card în tot site-ul: fotografie, titlu, un rând. */
export const Card = ({ href, img, title, note }: { href: string; img: { url: string; focus?: string; variants?: Img['variants'] }; title: string; note?: string }) => (
  <a className="card" href={href}>
    <span className="card-photo">
      <img src={img.variants?.[0]?.url ?? img.url} alt="" width={480} height={360} loading="lazy" style={img.focus ? { objectPosition: img.focus } : undefined} />
    </span>
    <span className="card-title">{title}</span>
    {note && <span className="card-note">{note}</span>}
  </a>
)

export const SpecimenCard = ({ s, href }: { s: Specimen; href: string }) => <Card href={href} img={{ url: s.url }} title={s.name} note={`Mina ${s.mine}`} />

export const range = (h: [string, string]) => h.map((x) => x.replace(/^0/, '')).join('\u2060–\u2060')
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

export const Fees = ({ fees, caption }: { fees: Fee[]; caption: string }) => (
  <table className="fees">
    <caption>{caption}</caption>
    <tbody>
      {fees.map((f) => (
        <tr key={f.label}>
          <th scope="row">
            {f.label}
            {f.note && <small>{f.note}</small>}
          </th>
          <td>{f.price}</td>
        </tr>
      ))}
    </tbody>
  </table>
)

export const Docs = ({ docs }: { docs: Doc[] }) => (
  <ul className="docs">
    {docs.map((d) => (
      <li key={d.url}>
        <Ext href={d.url}>{d.label}</Ext>
      </li>
    ))}
  </ul>
)

const nr = (n: number) => String(n).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.')
/** Bare orizontale; valoarea este scrisă lângă fiecare. */
export const BarTable = ({ bars, hrefs }: { bars: Bars; hrefs?: Record<string, string> }) => {
  const max = Math.max(...bars.rows.map((r) => r[1]))
  return (
    <table className="bars">
      <caption>{bars.caption}</caption>
      <tbody>
        {bars.rows.map(([label, n]) => (
          <tr key={label}>
            <th scope="row">{hrefs?.[label] ? <a href={hrefs[label]}>{label}</a> : label}</th>
            <td>
              <span className="bar" style={{ width: `${Math.max(0.4, (n / max) * 100)}%` }} aria-hidden="true" />
              <span className="bar-n">{nr(n)}{bars.unit}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const ORES = { xy: 'Aur și argint', cx: 'Plumb și zinc', cu: 'Cupru' } as const

export const Blocks = ({ blocks }: { blocks: Block[] }) =>
  blocks.map((b, i) => {
    if (typeof b === 'string') return <p key={i}>{b}</p>
    if ('h' in b) return <h2 key={i}>{b.h}</h2>
    if ('list' in b) return <ul key={i} className="list">{b.list.map((x) => <li key={x}>{x}</li>)}</ul>
    if ('dl' in b) return <dl key={i} className="facts">{b.dl.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    if ('link' in b) return <p key={i}><A l={b.link} /></p>
    if ('bars' in b) return <BarTable key={i} bars={b.bars} />
    if ('table' in b)
      return (
        <table key={i} className="grid-table">
          <caption>{b.table.caption}</caption>
          <thead><tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{b.table.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, n) => <td key={n}>{c}</td>)}</tr>)}</tbody>
        </table>
      )
    return (
      <div key={i} className="ore">
        <p className="ore-key">{(Object.keys(ORES) as (keyof typeof ORES)[]).map((o) => <span key={o}><i className={`ore-${o}`} aria-hidden="true" />{ORES[o]}</span>)}</p>
        <div className="ore-fields">
          {b.fields.map((f) => (
            <section key={f.name}>
              <h3>{f.name}</h3>
              <ul>
                {f.items.map((x) => (
                  <li key={x.name}>
                    {x.name}
                    <span className="ore-marks">
                      {x.ores.map((o) => <i key={o} className={`ore-${o}`} aria-hidden="true" />)}
                      <span className="sr"> ({x.ores.map((o) => ORES[o].toLowerCase()).join(', ')})</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    )
  })

/** Pagină de citit: text în stânga, fotografie și paginile vecine în dreapta. */
export const TopicPage = ({ topic, siblings, base, up, nav, children }: { topic: Topic; siblings: Topic[]; base: string; up?: Link; nav: string; children?: ReactNode }) => (
  <>
    <PageHead title={topic.title} lead={topic.lead} up={up} />
    <div className="wrap reading">
      <article className="prose">
        {topic.facts && <dl className="facts">{topic.facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>}
        <Blocks blocks={topic.blocks} />
        {children}
        <p className="muted source">Sursa: <Ext href={topic.source}>pagina oficială</Ext></p>
      </article>
      <aside>
        <figure>
          <Photo img={topic.image} sizes="(min-width: 960px) 420px, 100vw" />
          <figcaption>{topic.image.alt}</figcaption>
        </figure>
        <nav aria-label={nav} className="side-nav">
          <h2>{nav}</h2>
          <ul>{siblings.map((s) => <li key={s.slug}><a href={`${base}/${s.slug}`} aria-current={s.slug === topic.slug ? 'page' : undefined}>{s.title}</a></li>)}</ul>
        </nav>
      </aside>
    </div>
  </>
)

export const EventRow = ({ e, level = 3 }: { e: Event; level?: 2 | 3 }) => {
  const H = `h${level}` as 'h2' | 'h3'
  return (
    <article className="event">
      <span className="event-photo">{e.image && <Photo img={e.image} alt="" sizes="260px" />}</span>
      <div>
        <p className="event-when"><time dateTime={e.start}>{formatRange(e.start, e.end)}</time></p>
        <H><Ext href={e.url}>{e.title}</Ext></H>
        <p>{e.text}</p>
        <p className="muted">{e.place}</p>
      </div>
    </article>
  )
}
