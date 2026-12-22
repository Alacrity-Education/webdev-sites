import Link from 'next/link'
import React from 'react'

import { getEvents, getLocations } from './data'
import { Hours } from './Hours'
import { LocationList } from './LocationList'
import { NetworkMap } from './NetworkMap'
import { Paragraphs } from './Paragraphs'
import { Photo } from './Photo'
import type { Block, LinkItem, SiteEvent } from './types'

/** Telefonul sediului central, folosit și la muzeele fără număr propriu publicat. */
const CENTRAL = '0263 211 063'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

export const Go: React.FC<LinkItem & { className?: string }> = ({ href, label, className }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {label}
    </Link>
  ) : (
    <a className={className} href={href}>
      {label}
    </a>
  )

const day = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const dayShort = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'long', timeZone: 'UTC' })
const when = (e: SiteEvent) => {
  const a = new Date(e.start)
  if (!e.end) return day.format(a)
  const b = new Date(e.end)
  return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()}–${day.format(b)}`
    : `${dayShort.format(a)} – ${day.format(b)}`
}

const MapHero = async ({ title, text }: Of<'mapHero'>) => (
  <section className="hero">
    <div className="wrap hero-grid">
      <div className="hero-text">
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        <p className="actions">
          <Link className="btn btn-light" href="/muzee">
            Alege un muzeu
          </Link>
          <Link className="btn btn-line-light" href="/vizita">
            Program și telefoane
          </Link>
        </p>
      </div>
      <NetworkMap locations={await getLocations()} />
    </div>
  </section>
)

const Seasons = ({ title, text }: Of<'seasons'>) => (
  <section className="seasons">
    <div className="wrap seasons-grid">
      <h2>{title}</h2>
      <Hours big />
      {text && <p>{text}</p>}
    </div>
  </section>
)

const Writers = async ({ title, text, items }: Of<'writers'>) => {
  const all = await getLocations()
  return (
    <section className="wrap block writers">
      <div className="writers-head">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <ul>
        {items.map((it) => {
          const l = all.find((x) => x.slug === it.slug)
          if (!l) throw new Error(`writers: nu există locația "${it.slug}"`)
          return (
            <li key={it.slug}>
              <Link href={`/muzee/${l.slug}`}>
                {l.image && <Photo media={l.image} />}
                <h3>{l.name}</h3>
                <span className="place">{l.place}</span>
              </Link>
              <p>{it.text}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const PlacesIndex = async ({ title, text }: Of<'placesIndex'>) => {
  const all = await getLocations()
  const areas = [...new Set(all.map((l) => l.area))]
  return (
    <section className="places">
      <div className="wrap">
        <h2>{title}</h2>
        {text && <p className="lead">{text}</p>}
        <div className="places-cols">
          {areas.map((a) => (
            <div key={a}>
              <h3>{a}</h3>
              <ul>
                {all
                  .filter((l) => l.area === a)
                  .map((l) => (
                    <li key={l.slug}>
                      <Link href={`/muzee/${l.slug}`}>{l.name}</Link>
                      <span>{l.place}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const EventItem = ({ e }: { e: SiteEvent }) => (
  <li>
    <p className="ev-when">
      <time dateTime={e.start}>{when(e)}</time>
      {e.time && <span>{e.time}</span>}
    </p>
    <div>
      <h3>{e.title}</h3>
      <p className="ev-place">{e.place}</p>
      <p>{e.text}</p>
    </div>
  </li>
)

const EventList = async ({ mode, title }: Of<'eventList'>) => {
  const today = new Date().toISOString().slice(0, 10)
  const all = await getEvents()
  const next = all.filter((e) => (e.end ?? e.start) >= today).reverse()
  const past = all.filter((e) => (e.end ?? e.start) < today)
  const shown = mode === 'latest' ? past.slice(0, 3) : past

  return (
    <section className="wrap block events">
      <h2>{title ?? 'Evenimente viitoare'}</h2>
      {next.length > 0 ? (
        <ul className="ev">{next.map((e) => <EventItem key={e.id} e={e} />)}</ul>
      ) : (
        <p className="todo">
          <strong>Niciun eveniment viitor nu este preluat aici.</strong> Vechiul site nu mai publică
          evenimente noi din iunie 2026. Agenda la zi este pe{' '}
          <a href="https://cmbn.ro/events/">site-ul oficial, cmbn.ro</a>.
        </p>
      )}
      {mode === 'latest' ? (
        <h3 className="ev-sub">Au avut loc în 2025</h3>
      ) : (
        <h2 id="arhiva">Arhivă: evenimente încheiate</h2>
      )}
      <ul className="ev">
        {shown.map((e) => (
          <EventItem key={e.id} e={e} />
        ))}
      </ul>
      {mode === 'latest' && (
        <Link className="btn btn-line" href="/agenda">
          Vezi arhiva de evenimente
        </Link>
      )}
    </section>
  )
}

const Text = ({ title, id, body, items, image, links, todo }: Of<'text'>) => (
  <section className={image ? 'wrap block text has-image' : 'wrap block text'} id={id}>
    <div className="text-col">
      {title && <h2>{title}</h2>}
      {body && <Paragraphs text={body} />}
      {items && (
        <dl className="see">
          {items.map((i) => (
            <div key={i.title}>
              <dt>{i.title}</dt>
              <dd>{i.text}</dd>
            </div>
          ))}
        </dl>
      )}
      {todo && (
        <p className="todo">
          <strong>De completat de instituție:</strong> {todo}
        </p>
      )}
      {links && (
        <p className="actions">
          {links.map((l) => (
            <Go key={l.href} {...l} className="btn btn-line" />
          ))}
        </p>
      )}
    </div>
    {image && <Photo media={image} caption />}
  </section>
)

const Timeline = ({ title, items }: Of<'timeline'>) => (
  <section className="timeline">
    <div className="wrap">
      <h2>{title}</h2>
      <ol>
        {items.map((i) => (
          <li key={i.year}>
            <span className="tl-year">{i.year}</span>
            <p>{i.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

const Audiences = ({ items }: Of<'audiences'>) => (
  <section className="audiences">
    <div className="wrap audiences-grid">
      {items.map((i) => (
        <div key={i.title}>
          <h2>{i.title}</h2>
          <p>{i.text}</p>
          <Go {...i.link} className="more" />
        </div>
      ))}
    </div>
  </section>
)

const VisitTable = async ({ title }: Of<'visitTable'>) => (
  <section className="wrap block">
    <h2>{title}</h2>
    <table className="visit-table">
      <thead>
        <tr>
          <th scope="col">Muzeu</th>
          <th scope="col">Unde</th>
          <th scope="col">Închis</th>
          <th scope="col">Telefon</th>
        </tr>
      </thead>
      <tbody>
        {(await getLocations()).map((l) => (
          <tr key={l.slug}>
            <th scope="row">
              <Link href={`/muzee/${l.slug}`}>{l.name}</Link>
            </th>
            <td data-label="Unde">{l.address}</td>
            <td data-label="Închis">{l.closed}</td>
            <td data-label="Telefon">
              <a href={`tel:+4${l.phone.replace(/\s/g, '')}`}>{l.phone}</a>
              {l.phone === CENTRAL && l.slug !== 'muzeul-bistrita' && (
                <span className="note"> (sediul central)</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
)

const Publications = ({ title, items }: Of<'publications'>) => (
  <section className="wrap block">
    <h2>{title}</h2>
    <ul className="pubs">
      {items.map((p) => (
        <li key={p.title}>
          {p.image && <Photo media={p.image} />}
          <div>
            <h3>
              <a href={p.href}>{p.title}</a>
            </h3>
            {(p.by || p.year) && <p className="ev-place">{[p.by, p.year].filter(Boolean).join(', ')}</p>}
            <p>{p.text}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
)

const Contact = async () => {
  const direct = (await getLocations()).filter((l) => l.phone !== CENTRAL)
  return (
    <section className="wrap contact">
      <div>
        <h2>Sediul central</h2>
        <address>
          <p>
            Strada General Grigore Bălan nr. 19
            <br />
            420016 Bistrița, județul Bistrița-Năsăud
          </p>
          <dl>
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href="tel:+40263211063">0263 211 063</a>
              </dd>
            </div>
            <div>
              <dt>Fax</dt>
              <dd>0263 230 046</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href="mailto:complexmuzealbn@yahoo.com">complexmuzealbn@yahoo.com</a>
                <br />
                <a href="mailto:complexmuzealbn@gmail.com">complexmuzealbn@gmail.com</a>
              </dd>
            </div>
            <div>
              <dt>Facebook</dt>
              <dd>
                <a href="https://www.facebook.com/complexmuzeal.bistritanasaud">complexmuzeal.bistritanasaud</a>
              </dd>
            </div>
          </dl>
        </address>
        <p>
          <a
            className="btn"
            href="https://www.google.com/maps/search/?api=1&query=Complexul+Muzeal+Bistri%C8%9Ba-N%C4%83s%C4%83ud+strada+General+Grigore+B%C4%83lan+19+Bistri%C8%9Ba"
          >
            Deschide în Google Maps
          </a>
        </p>
      </div>
      <div>
        <h2>Direct la muzeele din județ</h2>
        <ul className="phones">
          {direct.map((l) => (
            <li key={l.slug}>
              <span>
                <Link href={`/muzee/${l.slug}`}>{l.name}</Link>
              </span>
              <a href={`tel:+4${l.phone.replace(/\s/g, '')}`}>{l.phone}</a>
            </li>
          ))}
        </ul>
        <p className="note">Pentru celelalte muzee, sunați la sediul central.</p>
      </div>
    </section>
  )
}

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => {
      switch (b.blockType) {
        case 'mapHero':
          return <MapHero key={i} {...b} />
        case 'seasons':
          return <Seasons key={i} {...b} />
        case 'writers':
          return <Writers key={i} {...b} />
        case 'placesIndex':
          return <PlacesIndex key={i} {...b} />
        case 'locationList':
          return <ListAll key={i} />
        case 'eventList':
          return <EventList key={i} {...b} />
        case 'text':
          return <Text key={i} {...b} />
        case 'timeline':
          return <Timeline key={i} {...b} />
        case 'audiences':
          return <Audiences key={i} {...b} />
        case 'visitTable':
          return <VisitTable key={i} {...b} />
        case 'publications':
          return <Publications key={i} {...b} />
        case 'contact':
          return <Contact key={i} />
        default:
          throw new Error(`content/pages: blockType necunoscut "${(b as { blockType: string }).blockType}"`)
      }
    })}
  </>
)

const ListAll = async () => <LocationList locations={await getLocations()} />
