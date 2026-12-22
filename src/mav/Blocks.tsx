import React from 'react'
import { Artists } from './Artists'
import { getEvents, getMuseum } from './content'
import { formatRange } from './dates'
import { OpenNow, Until, Week } from './Live'
import type { Block, EventDoc, Hero, LinkItem } from './types'
import { A, Actions, Card, Inline, Missing, Paragraphs, Picture, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null

export const when = (e: EventDoc) =>
  e.openEnded
    ? `din ${formatRange(e.start)}`
    : e.openingOnly
      ? `vernisaj ${formatRange(e.start)}`
      : formatRange(e.start, e.end)

export const EventCard: React.FC<{ e: EventDoc }> = ({ e }) => (
  <Card
    title={e.title}
    href={`/evenimente/${e.slug}`}
    label={
      <>
        {e.kind}, <time dateTime={e.start}>{keep(when(e))}</time>
      </>
    }
    image={e.image}
  />
)

const PHONE_NOTE = 'telefonul sălii de expoziții este suspendat temporar'

/** Hours, tickets and address in short, for the front page. */
async function Visit() {
  const m = await getMuseum()
  return (
    <div className="visit">
      <div>
        <h3>Program obișnuit</h3>
        <p>Miercuri – duminică</p>
        <p className="big">9.00–16.30</p>
        <p>Luni și marți închis</p>
        <p>
          <A href="/vizitare#program">Programul pe zile</A>
        </p>
      </div>
      <div>
        <h3>Bilete</h3>
        <dl className="fees">
          <div>
            <dt>Adulți</dt>
            <dd>{keep('6 lei')}</dd>
          </div>
          <div>
            <dt>Copii, elevi, studenți</dt>
            <dd>{keep('1,50 lei')}</dd>
          </div>
        </dl>
        <p className="note">Tarife publicate pentru 2025, cele mai recente.</p>
        <p>
          <A href="/vizitare#taxe">Toate taxele și scutirile</A>
        </p>
      </div>
      <div>
        <h3>Adresă și contact</h3>
        <p>{keep(m.address)}</p>
        <p>
          <a href={`mailto:${m.email}`}>{m.email}</a>
          <br />
          <a href={m.offices.phoneHref}>{m.offices.phone}</a> (sediul muzeografilor; {PHONE_NOTE})
        </p>
        <p>
          <A href="/contact#harta">Vezi harta</A>
        </p>
      </div>
    </div>
  )
}

async function Holidays() {
  const { holidays: h } = await getMuseum()
  return (
    <Until day="2027-01-03">
      <div className="holidays">
        <div>
          <h2>{keep(h.title)}</h2>
          <p>
            Orele pentru zilele deschise nu sunt precizate. Sursa: <A href={h.source}>anunțul muzeului</A>, văzut la{' '}
            {keep('22 decembrie 2026')}.
          </p>
        </div>
        <ul>
          {h.items.map((d) => (
            <li key={d.days} className={d.open ? 'is-open' : undefined}>
              <span>{keep(d.days)}</span> <strong>{d.open ? 'deschis' : 'închis'}</strong>
            </li>
          ))}
        </ul>
      </div>
    </Until>
  )
}

async function HoursBlock() {
  const m = await getMuseum()
  return (
    <div className="hours">
      <OpenNow hours={m.hours} />
      <Week hours={m.hours} />
      <p className="note">
        Sursa: <A href={m.hoursSource}>pagina „Program”</A> a muzeului. Afișul expoziției Ianchelevici din vara anului 2026
        indica ora de închidere 17.00; aici este folosită pagina de program.
      </p>
    </div>
  )
}

async function Fees() {
  const { fees } = await getMuseum()
  return (
    <>
      <p className="intro">
        {keep(fees.act)} <A href={fees.source}>Tabelul publicat de muzeu</A>
      </p>
      {fees.groups.map((g) => (
        <div key={g.title} className="fee-group">
          <h3>{g.title}</h3>
          <dl className="fees">
            {g.items.map((f) => (
              <div key={f.label}>
                <dt>{keep(f.label)}</dt>
                <dd>{keep(f.price)}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <p className="note">{keep(fees.note)}</p>
    </>
  )
}

async function Events({ intro, limit, links }: Of<'events'>) {
  // On the front page the running exhibition has its own section, so the list starts after it.
  const all = await getEvents()
  const events = limit ? all.filter((e) => !e.openEnded).slice(0, limit) : all
  return (
    <>
      <Intro text={intro} />
      <ul className="cards">
        {events.map((e) => (
          <EventCard key={e.id} e={e} />
        ))}
      </ul>
      <Actions links={links} />
    </>
  )
}

const Links: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <ul className="links">
    {items.map((l) => (
      <li key={l.href + l.label}>
        <A href={l.href}>{keep(l.label)}</A>
        {l.note && <span className="note">{keep(l.note)}</span>}
      </li>
    ))}
  </ul>
)

/** 1 catalog, 2 cataloage, 22 de cataloage. */
const counted = (n: number, one: string, many: string) =>
  n === 1 ? `1 ${one}` : `${n} ${n % 100 === 0 || n % 100 >= 20 ? 'de ' : ''}${many}`

async function Places() {
  const m = await getMuseum()
  return (
    <div className="visit">
      <div>
        <h3>Sediul expozițional și administrativ</h3>
        <p>{keep(m.address)}</p>
        <p>
          <a href={`mailto:${m.email}`}>{m.email}</a>
        </p>
        <p className="note">Telefonul {m.suspendedPhone} este suspendat temporar, după pagina de contact a muzeului.</p>
      </div>
      <div>
        <h3>Sediul muzeografilor</h3>
        <p>{keep(m.offices.address)}</p>
        <p>
          <a href={m.offices.phoneHref}>{m.offices.phone}</a>
          <br />
          <a href={`mailto:${m.email}`}>{m.email}</a>
        </p>
      </div>
      <div>
        <h3>Pe internet</h3>
        <p>
          <A href={m.facebook}>Facebook</A>
        </p>
        <p>
          <A href={m.official}>Site-ul oficial</A>
        </p>
      </div>
    </div>
  )
}

async function Map() {
  const m = await getMuseum()
  return (
    <figure className="map">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/harta-bloc-v3b.svg"
          width={900}
          height={754}
          alt="Hartă: muzeul se află la parterul blocului V3B de pe strada Tecuci, aproape de strada Traian și de Piața Centrală."
          loading="lazy"
        />
      </div>
      <figcaption>
        <A href={m.map}>Deschide locul indicat de muzeu în Google Maps</A>
        <br />
        Hartă desenată după datele <A href="https://www.openstreetmap.org/copyright">© contribuitorii OpenStreetMap</A>
      </figcaption>
    </figure>
  )
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'visit':
      return <Visit />
    case 'holidays':
      return <Holidays />
    case 'hours':
      return <HoursBlock />
    case 'fees':
      return <Fees />
    case 'places':
      return <Places />
    case 'map':
      return <Map />
    case 'events':
      return <Events {...b} />
    case 'current':
      return (
        <div className="split">
          <div>
            <p className="kicker">
              {b.event.kind}, deschisă la {keep(formatRange(b.event.start))}
            </p>
            <h2>{keep(b.event.title)}</h2>
            <p>
              <Inline text={b.text} />
            </p>
            <Actions links={[{ label: 'Despre expoziție', href: `/evenimente/${b.event.slug}` }]} />
          </div>
          {b.event.image && <Picture image={b.event.image} />}
        </div>
      )
    case 'prose':
      return b.image ? (
        <div className="split">
          <div className="prose">
            {b.heading && <h2>{keep(b.heading)}</h2>}
            <Paragraphs body={b.body} />
            <Actions links={b.links} />
          </div>
          <figure>
            <Picture image={b.image} />
            {b.caption && <figcaption>{keep(b.caption)}</figcaption>}
          </figure>
        </div>
      ) : (
        <div className="prose">
          <Paragraphs body={b.body} />
          <Actions links={b.links} />
        </div>
      )
    case 'picture':
      return (
        <figure>
          <Picture image={b.image} />
          <figcaption>{keep(b.caption)}</figcaption>
        </figure>
      )
    case 'cards':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="cards">
            {b.items.map((c) => (
              <Card key={c.title} {...c} />
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'gallery':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="gallery">
            {b.items.map((g) => (
              <li key={g.image.id}>
                <figure>
                  <Picture image={g.image} />
                  {g.caption && <figcaption>{keep(g.caption)}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'timeline':
      return (
        <>
          <Intro text={b.intro} />
          <ol className="timeline">
            {b.items.map((t) => (
              <li key={t.date + t.text}>
                <p className="t-date">{keep(t.date)}</p>
                <p>
                  <Inline text={t.text} />
                </p>
              </li>
            ))}
          </ol>
        </>
      )
    case 'list':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="plain-list">
            {b.items.map((t) => (
              <li key={t}>
                <Inline text={t} />
              </li>
            ))}
          </ul>
        </>
      )
    case 'names':
      return (
        <div className="names">
          {b.groups.map((g) => (
            <div key={g.title}>
              <h3>{keep(g.title)}</h3>
              <p>{keep(g.names.join(', '))}</p>
            </div>
          ))}
        </div>
      )
    case 'people':
      return (
        <>
          {b.groups.map((g) => (
            <div key={g.title} className="fee-group">
              <h2>{g.title}</h2>
              <dl className="fees">
                {g.items.map((p) => (
                  <div key={p.name}>
                    <dt>
                      <strong>{keep(p.name)}</strong>
                    </dt>
                    <dd className="role">{p.role}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </>
      )
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <Links items={b.items} />
          {b.more && (
            <details className="fold">
              <summary>{b.more.title}</summary>
              <Links items={b.more.items} />
            </details>
          )}
        </>
      )
    case 'archive':
      return (
        <>
          <Intro text={b.intro} />
          {b.groups.map((g, i) => (
            <details key={g.title} className="fold" open={i === 0}>
              <summary>
                {g.title} <span className="note">{counted(g.items.length, b.one, b.many)}</span>
              </summary>
              <Links items={g.items} />
            </details>
          ))}
        </>
      )
    case 'artists':
      return (
        <>
          <Intro text={b.intro} />
          <Artists letters={b.letters} />
        </>
      )
    case 'missing':
      return <Missing body={b.body} />
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

/** Beside a picture the title belongs with the text, so those blocks print it themselves. */
const ownsHeading = (b: Block) => b.blockType === 'prose' && b.image

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section key={i} id={b.anchor} className={`block block-${b.blockType}`}>
        <div className="wrap">
          {b.heading && !ownsHeading(b) && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)

export async function PageHero({ hero }: { hero: Hero }) {
  const home = hero.type === 'home'
  const hours = home ? (await getMuseum()).hours : null
  return (
    <section className={`wrap hero${hero.image ? ' split' : ''}${home ? ' hero-home' : ''}`}>
      <div>
        {hero.kicker && <p className="kicker">{keep(hero.kicker)}</p>}
        <h1>{keep(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        {hours && <OpenNow hours={hours} />}
        <Actions links={hero.links} />
      </div>
      {hero.image && (
        <figure>
          <Picture image={hero.image} eager />
          {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
}
