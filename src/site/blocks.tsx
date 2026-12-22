import Link from 'next/link'
import React from 'react'

import { Card, placeCard } from './Card'
import { getEvents, getLocations, groupsOf } from './data'
import { Go } from './Go'
import { Hours } from './Hours'
import { NetworkMap } from './NetworkMap'
import { Paragraphs } from './Paragraphs'
import { Photo } from './Photo'
import { SourceNote } from './SourceNote'
import { Todo } from './Todo'
import type { Block, SiteEvent } from './types'

/** Telefonul sediului central, folosit și la muzeele fără număr propriu publicat. */
const CENTRAL = '0263 211 063'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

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

const Hero = ({ title, text, link, image }: Of<'hero'>) => (
  <section className="wrap hero">
    <Photo media={image} priority />
    <div className="hero-text">
      <h1>{title}</h1>
      <p>{text}</p>
      <Go {...link} className="btn" />
    </div>
  </section>
)

const Network = async ({ title, text }: Of<'network'>) => {
  const all = await getLocations()
  return (
    <section className="wrap block" id="harta">
      <h2>{title}</h2>
      <p className="lead">{text}</p>
      <div className="network">
        <NetworkMap locations={all} />
        <div className="network-list">
          {groupsOf(all).map(([group, list]) => (
            <div key={group}>
              <h3>{group}</h3>
              <ul>
                {list.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/muzee/${l.slug}`}>{l.menuName}</Link>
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

const Seasons = ({ title, text, link }: Of<'seasons'>) => (
  <section className="tint">
    <div className="wrap block seasons">
      <h2>{title}</h2>
      <Hours big />
      <div>
        {text && <p>{text}</p>}
        <SourceNote />
      </div>
      {link && <Go {...link} className="btn btn-line" />}
    </div>
  </section>
)

const Writers = async ({ title, text, items }: Of<'writers'>) => {
  const all = await getLocations()
  return (
    <section className="wrap block">
      <h2>{title}</h2>
      <p className="lead">{text}</p>
      <ul className="cards cards-4">
        {items.map((it) => {
          const l = all.find((x) => x.slug === it.slug)
          if (!l) throw new Error(`writers: nu există locația "${it.slug}"`)
          return <Card key={it.slug} {...placeCard(l)} text={it.text} />
        })}
      </ul>
    </section>
  )
}

const LocationList = async () => (
  <div className="wrap loclist">
    {groupsOf(await getLocations()).map(([group, list]) => (
      <section key={group}>
        <h2>{group}</h2>
        <ul className="cards">
          {list.map((l) => (
            <Card key={l.slug} {...placeCard(l)} text={l.lead} />
          ))}
        </ul>
      </section>
    ))}
  </div>
)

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
        <p className="ev-next">
          Pentru evenimentele viitoare, vedeți site-ul oficial, <Go href="https://cmbn.ro/" label="cmbn.ro" />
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

const Text = ({ title, id, body, items, list, image, links, todo, source }: Of<'text'>) => (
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
      {list && (
        <ul className="links">
          {list.map((l) => (
            <li key={l.href}>
              <Go href={l.href} label={l.label} />
              {l.note && <span>{l.note}</span>}
            </li>
          ))}
        </ul>
      )}
      {source && <SourceNote what={source} />}
      {todo && <Todo text={todo} />}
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

const Timeline = ({ title, items, link }: Of<'timeline'>) => (
  <section className="wrap block text">
    <h2>{title}</h2>
    <ol className="timeline">
      {items.map((i) => (
        <li key={i.year}>
          <strong>{i.year}</strong>
          <p>{i.text}</p>
        </li>
      ))}
    </ol>
    {link && <Go {...link} className="btn btn-line" />}
  </section>
)

const Audiences = ({ items }: Of<'audiences'>) => (
  <section className="wrap block">
    <ul className="cards cards-2">
      {items.map((i) => (
        <Card key={i.title} as="h2" href={i.link.href} title={i.title} text={i.text} image={i.image} />
      ))}
    </ul>
  </section>
)

const Tours = async ({ title, id, text }: Of<'tours'>) => (
  <section className="wrap block text" id={id}>
    <h2>{title}</h2>
    <p>{text}</p>
    <ul className="links links-2">
      {(await getLocations()).map(
        (l) =>
          l.tour && (
            <li key={l.slug}>
              <Go href={l.tour} label={l.menuName} />
            </li>
          ),
      )}
    </ul>
  </section>
)

const VisitTable = async ({ title, id }: Of<'visitTable'>) => (
  <section className="wrap block" id={id}>
    <h2>{title}</h2>
    <SourceNote what="Program, adrese și telefoane preluate" />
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

const Publications = ({ title, id, items, link }: Of<'publications'>) => (
  <section className="wrap block text" id={id}>
    <h2>{title}</h2>
    <dl className="see">
      {items.map((p) => (
        <div key={p.title}>
          <dt>
            <Go href={p.href} label={p.title} />
          </dt>
          <dd>
            {(p.by || p.year) && <span className="place">{[p.by, p.year].filter(Boolean).join(', ')}. </span>}
            {p.text}
          </dd>
        </div>
      ))}
    </dl>
    {link && <Go {...link} className="btn btn-line" />}
  </section>
)

const Contact = async () => {
  const direct = (await getLocations()).filter((l) => l.phone !== CENTRAL)
  return (
    <section className="wrap contact">
      <SourceNote what="Date de contact preluate" />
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
                <Go href="https://www.facebook.com/complexmuzeal.bistritanasaud" label="complexmuzeal.bistritanasaud" />
              </dd>
            </div>
          </dl>
        </address>
        <p>
          <Go
            className="btn"
            href="https://www.google.com/maps/search/?api=1&query=Complexul+Muzeal+Bistri%C8%9Ba-N%C4%83s%C4%83ud+strada+General+Grigore+B%C4%83lan+19+Bistri%C8%9Ba"
            label="Google Maps"
          />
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
        case 'hero':
          return <Hero key={i} {...b} />
        case 'network':
          return <Network key={i} {...b} />
        case 'seasons':
          return <Seasons key={i} {...b} />
        case 'writers':
          return <Writers key={i} {...b} />
        case 'locationList':
          return <LocationList key={i} />
        case 'eventList':
          return <EventList key={i} {...b} />
        case 'text':
          return <Text key={i} {...b} />
        case 'timeline':
          return <Timeline key={i} {...b} />
        case 'audiences':
          return <Audiences key={i} {...b} />
        case 'tours':
          return <Tours key={i} {...b} />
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
