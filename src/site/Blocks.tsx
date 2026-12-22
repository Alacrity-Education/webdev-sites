import React from 'react'
import { getEvents, getLocations, getMuseum } from './content'
import { formatRange } from './dates'
import { Gallery } from './Gallery'
import { OpenNow, WhileOpen } from './OpenNow'
import type { Block, EventDoc, Hero, LinkItem, Location } from './types'
import { A, Actions, Card, Emblem, Inline, Missing, Paragraphs, Picture, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null

/** The dates as the museum gives them; a machine-readable date only when they are exact. */
export const When: React.FC<{ e: EventDoc }> = ({ e }) =>
  e.when ? <>{keep(e.when[0]!.toUpperCase() + e.when.slice(1))}</> : <time dateTime={e.start}>{keep(formatRange(e.start, e.end))}</time>

/** News: one row each, with a picture only where there is one. */
export const EventRows: React.FC<{ events: EventDoc[] }> = ({ events }) => (
  <ol className="rows">
    {events.map((e) => (
      <li key={e.id}>
        <p className="note">
          <strong>
            <When e={e} />
          </strong>
          <br />
          {e.kind}
        </p>
        <div>
          <h3>
            <A href={`/evenimente/${e.slug}`}>{keep(e.title)}</A>
          </h3>
          <p>{keep(e.summary)}</p>
        </div>
        {e.image && <Picture image={e.image} alt="" />}
      </li>
    ))}
  </ol>
)

const Hours: React.FC<{ hours: string[] }> = ({ hours }) => (
  <>
    {hours.map((h) => (
      <React.Fragment key={h}>
        <Inline text={h} />
        <br />
      </React.Fragment>
    ))}
  </>
)

/** Address, hours, phone and directions of one site. */
const Facts: React.FC<{ l: Location; access?: boolean }> = ({ l, access }) => (
  <dl className="where">
    <div>
      <dt>Program</dt>
      <dd>
        <Hours hours={l.hours} />
      </dd>
    </div>
    <div>
      <dt>Adresă</dt>
      <dd>
        {keep(l.address)}
        <br />
        <A href={l.map}>Vezi pe hartă</A>
      </dd>
    </div>
    <div>
      <dt>Telefon</dt>
      <dd>
        <a href={l.phoneHref}>{keep(l.phone)}</a>
      </dd>
    </div>
    {access && (
      <div>
        <dt>Cum ajungeți</dt>
        <dd>
          <Hours hours={l.access} />
        </dd>
      </div>
    )}
  </dl>
)

async function Locations({ intro, full, links }: Of<'locations'>) {
  const all = await getLocations()
  return (
    <>
      <Intro text={intro} />
      {full ? (
        <div className="places">
          {all.map((l) => (
            <article key={l.id} id={l.href.split('/').pop()}>
              <h3>
                <A href={l.href}>{keep(l.name)}</A>
              </h3>
              <Facts l={l} access />
            </article>
          ))}
        </div>
      ) : (
        <ul className="cards is-pairs">
          {all.map((l) => (
            <Card key={l.id} title={l.name} href={l.href} label={l.town} text={l.text} image={l.image} />
          ))}
        </ul>
      )}
      <Actions links={links} />
    </>
  )
}

async function Fees() {
  const { fees } = await getMuseum()
  return (
    <div className="fees-grid">
      <div>
        <dl className="fees">
          {fees.items.map((f) => (
            <div key={f.label}>
              <dt>{keep(f.label)}</dt>
              <dd>{keep(f.price)}</dd>
            </div>
          ))}
        </dl>
        <p className="note">
          În vigoare de la 1 martie 2026. <A href={fees.source}>Tabelul publicat de muzeu</A> Înlocuiește tarifele de 6, 3 și 1,50 lei, rămase pe pagina „Informații utile”.
        </p>
      </div>
      <div>
        <h3>Intrarea este gratuită pentru</h3>
        <ul className="plain-list">
          {fees.free.map((t) => (
            <li key={t}>{keep(t)}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

async function Events({ intro, limit, offset = 0, links }: Of<'events'>) {
  const events = await getEvents()
  return (
    <>
      <Intro text={intro} />
      <EventRows events={events.slice(offset, limit && offset + limit)} />
      <Actions links={links} />
    </>
  )
}

/** Exhibitions that can be visited now: poster beside the facts. */
const Current: React.FC<Of<'current'>> = ({ events, links }) => (
  <>
    <div className="current">
      {events.map((e) => (
        <WhileOpen key={e.id} until={e.openEnded ? undefined : e.end}>
          <article className="show">
            {e.image && <Picture image={e.image} alt="" />}
            <div>
              <p className="card-label"><When e={e} /></p>
              <h3>
                <A href={`/evenimente/${e.slug}`}>{keep(e.title)}</A>
              </h3>
              <p>{keep(e.summary)}</p>
              {e.place && <p className="note">{keep(e.place)}</p>}
            </div>
          </article>
        </WhileOpen>
      ))}
    </div>
    <Actions links={links} />
  </>
)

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

const render = (b: Block) => {
  switch (b.blockType) {
    case 'locations':
      return <Locations {...b} />
    case 'location':
      return (
        <div className="visit-box">
          <Facts l={b.location} access />
          <Actions links={[{ label: 'Tarife', href: '/vizitare#tarife' }]} />
        </div>
      )
    case 'fees':
      return <Fees />
    case 'events':
      return <Events {...b} />
    case 'current':
      return <Current {...b} />
    case 'gallery':
      return (
        <>
          <Intro text={b.intro} />
          <Gallery items={b.items} />
          <Actions links={b.links} />
        </>
      )
    case 'tours':
      return (
        <div className="tours">
          <div>
            {b.heading && <h2>{keep(b.heading)}</h2>}
            <p>{keep(b.body)}</p>
            <ul>
              {b.items.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{keep(l.label)}</A>
                </li>
              ))}
            </ul>
          </div>
          <Emblem className="emblem" />
        </div>
      )
    case 'prose':
      return (
        <div className={b.image ? 'split' : undefined}>
          <div className="prose">
            {b.image && b.heading && <h2>{keep(b.heading)}</h2>}
            <Paragraphs body={b.body} />
            <Actions links={b.links} />
          </div>
          {b.image && (
            <figure className={b.image.height > b.image.width ? 'is-tall' : undefined}>
              <Picture image={b.image} />
              {b.caption && <figcaption>{keep(b.caption)}</figcaption>}
            </figure>
          )}
        </div>
      )
    case 'cards':
      return (
        <>
          <Intro text={b.intro} />
          <ul className={`cards${b.items.length === 4 || b.items.length === 2 ? ' is-pairs' : ''}`}>
            {b.items.map((c) => (
              <Card key={c.title} {...c} />
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'facts':
      return (
        <>
          <Intro text={b.intro} />
          <dl className="facts">
            {b.items.map((f) => (
              <div key={f.label}>
                <dt>{keep(f.label)}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </>
      )
    case 'timeline':
      return (
        <>
          <Intro text={b.intro} />
          <ol className="timeline">
            {b.items.map((t) => (
              <li key={t.date + t.text.slice(0, 24)}>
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
          <Actions links={b.links} />
        </>
      )
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <Links items={b.items} />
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
const ownsHeading = (b: Block) => b.blockType === 'tours' || (b.blockType === 'prose' && b.image)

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

/** Front page: name and photograph, then hours, price and address in one strip. */
async function HomeHero({ hero }: { hero: Hero }) {
  const m = await getMuseum()
  return (
    <>
      <section className="hero-home">
        <div className="hero-text">
          <h1>{keep(hero.title)}</h1>
          {hero.lead && <p className="lead">{keep(hero.lead)}</p>}
          <Actions links={hero.links} />
        </div>
        {hero.image && <Picture image={hero.image} eager />}
      </section>
      <section className="strip" aria-label="Vizitați sediul central">
        <div className="wrap">
          <div>
            <OpenNow hours={m.hours} fallback="Deschis de marți până sâmbătă" />
            <p>
              Marți–vineri {keep('10:00–17:00')}, sâmbătă {keep('10:00–14:00')}
            </p>
          </div>
          <div>
            <p>
              <strong>Bilet: {keep('12 lei')}</strong>
            </p>
            <p>
              Elevi și studenți {keep('3 lei')}, pensionari {keep('6 lei')}
            </p>
          </div>
          <div>
            <p>
              <strong>{keep('Str. Gábor Áron nr. 16')}</strong>
            </p>
            <p>
              Sfântu Gheorghe, <A href={m.map}>vezi pe hartă</A>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export const PageHero: React.FC<{ hero: Hero }> = ({ hero }) =>
  hero.type === 'home' ? (
    <HomeHero hero={hero} />
  ) : (
    <section className={`wrap hero${hero.image ? ' split' : ''}`}>
      <div>
        {hero.kicker && (
          <p className="kicker">
            <A href={hero.kicker.href}>{hero.kicker.label}</A>
          </p>
        )}
        <h1>{keep(hero.title)}</h1>
        {hero.lead && (
          <p className="lead">
            <Inline text={hero.lead} />
          </p>
        )}
        <Actions links={hero.links} />
      </div>
      {hero.image && (
        <figure className={hero.image.height > hero.image.width ? 'is-tall' : undefined}>
          <Picture image={hero.image} eager />
          {hero.caption && <figcaption>{keep(hero.caption)}</figcaption>}
        </figure>
      )}
    </section>
  )
