import type { ReactNode } from 'react'

import type { Doc, Event, Fee, Img, Location } from '@/site/data'

export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} className={className}>
    {children}
    <span aria-hidden="true" className="ext"> ↗</span>
    <span className="sr"> (pe alt site)</span>
  </a>
)

export const Photo = ({ img, eager, sizes }: { img: Img; eager?: boolean; sizes?: string }) => (
  <img
    src={img.url}
    alt={img.alt}
    width={img.width}
    height={img.height}
    sizes={sizes}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    style={img.focus ? { objectPosition: img.focus } : undefined}
  />
)

export const PageHead = ({ title, lead, children }: { title: string; lead?: ReactNode; children?: ReactNode }) => (
  <div className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  </div>
)

/** Loc marcat pentru ce nu este publicat și trebuie completat de muzeu. */
export const Missing = ({ children }: { children: ReactNode }) => (
  <div className="missing" role="note">
    <strong>De completat de muzeu</strong>
    <div>{children}</div>
  </div>
)

export const Card = ({ l }: { l: Location }) => (
  <a className="card" href={`/muzee/${l.slug}`}>
    <span className="card-photo">
      {l.image ? (
        <Photo img={{ ...l.image, alt: '' }} />
      ) : (
        <span className="card-empty">
          <img src="/emblema.svg" alt="" width={98} height={66} />
          Fotografie de completat
        </span>
      )}
    </span>
    <span className="card-title">{l.name}</span>
    <span className="card-place">{l.place}</span>
  </a>
)

export const mapsUrl = (l: Location) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.maps)}`
/** „10:00–18:00”, fără rupere de rând la liniuță. */
export const range = (h: [string, string]) => h.join('\u2060–\u2060')
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`

export const FeesTable = ({ fees }: { fees: Fee[] }) => (
  <table className="fees">
    <thead>
      <tr>
        <th scope="col">Muzeu</th>
        <th scope="col">Adulți</th>
        <th scope="col">Grupuri de elevi și studenți*</th>
        <th scope="col">Pensionari</th>
        <th scope="col">Ghidaj, pe tur</th>
      </tr>
    </thead>
    <tbody>
      {fees.map((f) => (
        <tr key={f.key}>
          <th scope="row">{f.title}</th>
          <td data-label="Adulți">{f.adult} lei</td>
          <td data-label="Grupuri de elevi și studenți*">{f.group} lei</td>
          <td data-label="Pensionari">{f.senior} lei</td>
          <td data-label="Ghidaj, pe tur">{f.guide ? `${f.guide} lei` : '–'}</td>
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

export const EventFeature = ({ e }: { e: Event }) => (
  <article className="event">
    {e.image && <Photo img={e.image} />}
    <div>
      <p className="event-when">{e.when}</p>
      <h3>{e.title}</h3>
      <p className="event-place">
        {e.kind}
        {e.place && `, ${e.place}`}
      </p>
      {e.text && <p>{e.text}</p>}
      <p>
        <Ext href={e.url}>Detalii pe site-ul muzeului</Ext>
      </p>
    </div>
  </article>
)
