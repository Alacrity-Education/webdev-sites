import React from 'react'
import { getEvents, getMuseum, getUnits } from './content'
import { CountyMap } from './CountyMap'
import { EventDate } from './EventDate'
import { OpenNow } from './OpenNow'
import type { Block, EventDoc, LinkItem, Unit } from './types'
import { A, Actions, Card, Inline, Missing, Paragraphs, Picture, Tel, keep, mapHref } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

/** The nine units under their town, in the order of the official page. */
const byTown = async () => {
  const [m, units] = await Promise.all([getMuseum(), getUnits()])
  return m.towns.map((t) => ({ ...t, units: units.filter((u) => u.town === t.name) }))
}

export const Hours: React.FC<{ unit: Unit; short?: boolean }> = ({ unit, short }) =>
  unit.hours ? (
    <>
      <span className="hours">{keep(unit.hoursText!)}</span>
      <OpenNow hours={unit.hours} short={short} callFirst={!!unit.note} />
    </>
  ) : (
    <span className="todo-inline">Program nepublicat. Sunați înainte.</span>
  )

async function Seat() {
  const m = await getMuseum()
  return (
    <p>
      <strong>Sediu temporar, din 1 septembrie 2022:</strong> {keep(m.seat)}, {m.seatNote}.{' '}
      <A href={mapHref(m.seatMap)}>Vezi pe hartă</A>
    </p>
  )
}

async function Network({ intro }: Of<'network'>) {
  const towns = await byTown()
  return (
    <div className="network">
      <div>
        {intro && <p className="intro">{intro}</p>}
        <CountyMap towns={towns} counts={Object.fromEntries(towns.map((t) => [t.name, t.units.length]))} />
      </div>
      <div>
        {towns.map((t) => (
          <section key={t.id} id={t.id} className="town-group">
            <h3>{t.name}</h3>
            <ul>
              {t.units.map((u) => (
                <li key={u.slug}>
                  <A href={`/sectii/${u.slug}`}>{u.name}</A>
                  <p>
                    <Hours unit={u} short />
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Actions links={[{ label: 'Adrese, telefoane și tarife', href: '/program-si-tarife' }]} />
      </div>
    </div>
  )
}

async function Tickets() {
  const m = await getMuseum()
  return (
    <dl className="tickets">
      {m.tickets.map((t) => (
        <div key={t.label}>
          <dt>{t.label}</dt>
          <dd>
            <strong>{keep(t.price)}</strong>
            {t.note && <span>{t.note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

async function UnitCards() {
  const towns = await byTown()
  return (
    <div className="towns">
      {towns.map((t) => (
        <section key={t.id} id={t.id} className={t.units.length > 1 ? 'town-cards is-row' : 'town-cards'}>
          <h2 className="block-heading">{t.name}</h2>
          <ul className="cards">
            {t.units.map((u) => (
              <Card key={u.slug} title={u.name} href={`/sectii/${u.slug}`} text={u.summary} image={u.image}>
                <p className="card-facts">
                  <span>{keep(u.address)}</span>
                  {u.addressCheck && <small>{keep(u.addressCheck)}</small>}
                  <Hours unit={u} />
                  {u.phone && <Tel n={u.phone} />}
                </p>
              </Card>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** Hours, address and phone of every unit in one table; a list of cards on phones. */
async function UnitTable({ contact }: { contact?: boolean }) {
  const units = await getUnits()
  return (
    <table className="units">
      <thead>
        <tr>
          <th scope="col">Secția</th>
          <th scope="col">{contact ? 'E-mail' : 'Program'}</th>
          <th scope="col">Adresa</th>
          <th scope="col">Telefon</th>
        </tr>
      </thead>
      <tbody>
        {units.map((u) => (
          <tr key={u.slug}>
            <th scope="row">
              <A href={`/sectii/${u.slug}`}>{u.name}</A>
              <span>{u.town}</span>
            </th>
            <td className={contact && !u.emails.length ? 'is-empty' : undefined}>
              {contact
                ? u.emails.length
                  ? u.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="block-link">
                        {e}
                      </a>
                    ))
                  : '–'
                : <Hours unit={u} short />}
            </td>
            <td>
              {keep(u.address)} <A href={mapHref(u.map)}>Hartă</A>
              {u.addressCheck && <small className="block-link">{keep(u.addressCheck)}</small>}
            </td>
            <td>
              {u.phone ? <Tel n={u.phone} /> : <Inline text={u.phoneNote!} />}
              {contact && u.fax && <span className="block-link">Fax: {u.fax}</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

async function Contact() {
  const m = await getMuseum()
  return (
    <div className="contact">
      <div>
        <h2>Sediul temporar</h2>
        <p>
          {keep(m.seat)}, {m.seatNote}
          <br />
          {m.seatPostcode}
        </p>
        <Actions links={[{ label: 'Vezi pe hartă', href: mapHref(m.seatMap) }]} />
      </div>
      <div>
        <h2>Telefon și e-mail</h2>
        <p>
          Telefon: <Tel n={m.phone} />
          <br />
          Fax: {keep(m.fax)}
          <br />
          <a href={`mailto:${m.email}`}>{m.email}</a>
        </p>
      </div>
      <div>
        <h2>Program cu publicul</h2>
        <Missing text="programul secretariatului și al audiențelor." />
      </div>
    </div>
  )
}

/** The form of the official page. It has no server here, so its fields are switched off. */
async function ContactForm() {
  const m = await getMuseum()
  return (
    <form className="form">
      <p className="intro">
        Formularul este doar o machetă și nu trimite mesaje. Până la lansare, scrieți la{' '}
        <a href={`mailto:${m.email}`}>{m.email}</a>.
      </p>
      <fieldset disabled>
        <legend className="sr-only">Mesaj către muzeu</legend>
        <label>
          Nume
          <input type="text" name="nume" autoComplete="name" />
        </label>
        <label>
          Adresă de e-mail
          <input type="email" name="email" autoComplete="email" />
        </label>
        <label className="is-wide">
          Mesaj
          <textarea name="mesaj" rows={5} />
        </label>
        <button type="submit" className="button">
          Trimite
        </button>
      </fieldset>
    </form>
  )
}

export const EventCard: React.FC<{ e: EventDoc; level?: 'h2' | 'h3' }> = ({ e, level }) => (
  <Card
    title={e.title}
    href={`/evenimente/${e.slug}`}
    label={<EventDate start={e.start} end={e.end} />}
    text={e.summary}
    image={e.image}
    level={level}
  >
    {e.place && <p className="card-facts">{keep(e.place)}</p>}
  </Card>
)

async function Events({ limit, notice, link }: Of<'events'>) {
  const events = await getEvents()
  const cards = events.filter((e) => e.body).slice(0, limit)
  const rest = limit ? [] : events.filter((e) => !e.body)
  return (
    <>
      {notice && <p className="intro">{notice}</p>}
      <ul className="cards">
        {cards.map((e) => (
          <EventCard key={e.id} e={e} level={limit ? 'h3' : 'h2'} />
        ))}
      </ul>
      {rest.length > 0 && (
        <>
          <h2 className="block-heading is-later">Din arhivă</h2>
          <ul className="rows">
            {rest.map((e) => (
              <li key={e.id}>
                <span className="label">
                  <EventDate start={e.start} end={e.end} />
                </span>
                <span>
                  <A href={e.source}>{e.title}</A>
                  {e.place && <small>{e.place}</small>}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      <Actions links={link && [link]} />
    </>
  )
}

const Gallery: React.FC<Of<'gallery'>> = ({ items, small, link }) => (
  <>
    <ul className={`gallery${small ? ' is-small' : ''}`}>
      {items.map((g) => (
        <li key={g.image.id}>
          <figure>
            <Picture image={g.image} sizes={small ? '(min-width: 960px) 18rem, 50vw' : '(min-width: 960px) 24rem, (min-width: 640px) 50vw, 100vw'} />
            <figcaption>{g.source && g.image.source ? <A href={g.image.source}>{keep(g.caption)}</A> : keep(g.caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    <Actions links={link && [link]} />
  </>
)

const Prose: React.FC<Of<'prose'>> = ({ body, aside, links, building }) => (
  <div className={`prose-grid${aside || building ? '' : ' is-single'}`}>
    <div className="prose">
      <Paragraphs body={body} level="h3" />
      <Actions links={links} />
    </div>
    {aside && (
      <div className="box">
        <Paragraphs body={aside} />
      </div>
    )}
    {building && <span className="building" aria-hidden="true" />}
  </div>
)

const LinkRows: React.FC<{ items: LinkItem[]; compact?: boolean }> = ({ items, compact }) => (
  <ul className={compact ? 'links is-compact' : 'links'}>
    {items.map((l) => (
      <li key={l.href + l.label}>
        <A href={l.href}>{keep(l.label)}</A>
        {l.note && <small>{l.note}</small>}
      </li>
    ))}
  </ul>
)

const Docs: React.FC<Of<'docs'>> = ({ sections }) => (
  <div className="docs">
    <nav aria-label="Pe această pagină">
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.title}</a>
          </li>
        ))}
      </ul>
    </nav>
    <div>
      {sections.map((s) => (
        <section key={s.id} id={s.id}>
          <h2>{s.title}</h2>
          {s.text && <p>{s.text}</p>}
          <LinkRows items={s.items} />
        </section>
      ))}
    </div>
  </div>
)

const render = (b: Block) => {
  switch (b.blockType) {
    case 'seat':
      return <Seat />
    case 'network':
      return <Network {...b} />
    case 'tickets':
      return <Tickets />
    case 'unitCards':
      return <UnitCards />
    case 'hours':
      return <UnitTable />
    case 'contactTable':
      return <UnitTable contact />
    case 'contact':
      return <Contact />
    case 'form':
      return <ContactForm />
    case 'events':
      return <Events {...b} />
    case 'gallery':
      return <Gallery {...b} />
    case 'prose':
      return <Prose {...b} />
    case 'facts':
      return (
        <dl className="facts">
          {b.items.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{keep(f.value)}</dd>
            </div>
          ))}
        </dl>
      )
    case 'table':
      return (
        <>
          <table className="prices">
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th scope="col" key={h}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{keep(r[0]!)}</th>
                  <td>{keep(r[1]!)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {b.note && (
            <p className="source">
              <Inline text={b.note} />
            </p>
          )}
        </>
      )
    case 'links':
      return (
        <>
          {b.intro && <p className="intro">{b.intro}</p>}
          {b.items && <LinkRows items={b.items} />}
          {b.groups?.map((g) => (
            <div key={g.title} className="link-group">
              <h3>{g.title}</h3>
              <LinkRows items={g.items} compact={b.compact} />
            </div>
          ))}
        </>
      )
    case 'covers':
      return (
        <ul className="covers">
          {b.items.map((c) => (
            <li key={c.href}>
              <Picture image={c.image} alt="" sizes="(min-width: 960px) 16rem, 45vw" />
              <h3>
                <A href={c.href}>{keep(c.title)}</A>
              </h3>
              <p>{c.by}</p>
            </li>
          ))}
        </ul>
      )
    case 'docs':
      return <Docs {...b} />
    case 'missing':
      return <Missing text={b.body} />
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section key={i} id={b.anchor} className={`block block-${b.blockType}${b.tone ? ` tone-${b.tone}` : ''}`}>
        <div className="wrap">
          {b.heading && <h2 className="block-heading">{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
