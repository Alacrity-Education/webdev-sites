import type { ReactNode } from 'react'

import { type Article, type Book, type Doc, type Event, type Fee, type Img, type Monument, ZONES } from '@/site/data'
import { formatDate, formatRange, monthName } from '@/site/dates'

export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} className={className}>
    {children}
    <span aria-hidden="true" className="ext">&nbsp;↗</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)

export const Photo = ({ img, eager, sizes }: { img: Img; eager?: boolean; sizes?: string }) => (
  <img
    src={img.url}
    srcSet={img.srcset}
    sizes={img.srcset ? sizes : undefined}
    alt={img.alt}
    width={img.width}
    height={img.height}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    style={img.focus ? { objectPosition: img.focus } : undefined}
  />
)

export const PageHead = ({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead.replaceAll('-', '-\u2060')}</p>}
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

/** Un singur fel de card în tot site-ul: fotografie, titlu, un rând. */
export const Card = ({ href, img, title, note, year, external }: { href: string; img?: Img; title: string; note?: string; year?: string; external?: boolean }) => (
  <a className="card" href={href}>
    <span className="card-photo">
      {img ? (
        <img src={img.thumb ?? img.url} alt="" width={510} height={382} loading="lazy" style={img.focus ? { objectPosition: img.focus } : undefined} />
      ) : (
        <span className="card-empty">Fotografie de completat</span>
      )}
    </span>
    {year && <span className="card-year">{year}</span>}
    <span className="card-title">
      {title}
      {external && (
        <>
          <span aria-hidden="true" className="ext">&nbsp;↗</span>
          <span className="sr"> (pe alt site)</span>
        </>
      )}
    </span>
    {note && <span className="card-note">{note}</span>}
  </a>
)

export const MonumentCard = ({ m, zone }: { m: Monument; zone?: boolean }) => (
  <Card href={`/muzeul-satului/${m.slug}`} img={m.image} title={m.name} note={[zone && ZONES[m.zone], m.date].filter(Boolean).join(', ') || undefined} />
)

/** „10:00–18:00”, fără rupere de rând la liniuță. */
export const range = (h: [string, string]) => h.join('\u2060–\u2060')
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
        {d.date && <span>{d.date}</span>}
      </li>
    ))}
  </ul>
)

export const EventRow = ({ e }: { e: Event }) => (
  <article className="event">
    <p className="event-when">
      <time dateTime={e.start}>{formatRange(e.start, e.end)}</time>
      {e.hours && <span>{e.hours.includes('–') ? e.hours : `ora ${e.hours}`}</span>}
    </p>
    <div>
      <h3>
        <Ext href={e.url}>{e.title}</Ext>
      </h3>
      <p>{e.text}</p>
      <p className="muted">{e.place}</p>
    </div>
  </article>
)

const when = (d: string) => (d.length > 7 ? formatDate(d) : d ? `${monthName(d)} ${d.slice(0, 4)}` : '')

export const ArticleRow = ({ a }: { a: Article }) => (
  <article className="row">
    <span className="row-photo">{a.image && <img src={a.image.thumb ?? a.image.url} alt={a.image.alt} width={a.image.width} height={a.image.height} loading="lazy" style={{ objectPosition: a.image.focus }} />}</span>
    <div>
      <h2>
        <Ext href={a.url}>{a.title}</Ext>
      </h2>
      <p>{a.text}</p>
      {a.date && <p className="muted">Publicat: {when(a.date)}</p>}
    </div>
  </article>
)

export const Books = ({ books }: { books: Book[] }) => (
  <ul className="books">
    {books.map((b) => (
      <li key={b.url}>
        <a href={b.url}>
          <img src={b.image.url} alt="" width={b.image.width} height={b.image.height} loading="lazy" />
          <strong>{b.title}</strong>
        </a>
        <span>{b.note}</span>
        <span>
          <Ext href={b.url}>Descarcă PDF</Ext>
        </span>
      </li>
    ))}
  </ul>
)
