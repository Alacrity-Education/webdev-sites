import React from 'react'
import { getEvents, getMuseum, getSections } from './content'
import { DAYS } from './dates'
import { EventDate } from './EventDate'
import { OpenNow } from './OpenNow'
import type { Block, EventDoc } from './types'
import { A, Actions, Inline, Missing, Paragraphs, Picture, SectionPhoto, Tel, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const short = (t: string) => t.replace(/^0/, '')

/** What a visitor needs first: hours, price, address. */
async function Visit() {
  const m = await getMuseum()
  return (
    <dl className="visit">
      <div>
        <dt>Program</dt>
        <dd>
          <strong>{keep(m.hoursText)}</strong>
          <span>{m.closedText}</span>
          <OpenNow hours={m.hours} />
        </dd>
      </div>
      <div>
        <dt>Bilet</dt>
        <dd>
          <strong>{keep(`${m.tickets[0]!.price} adulți`)}</strong>
          <span>{keep(`${m.tickets[1]!.price} pensionari; ${m.tickets[2]!.price} elevi și studenți`)}</span>
          <span>Lista publicată la 10 ianuarie 2024</span>
          <A href="/program-si-tarife#tarife">Toate tarifele și gratuitățile</A>
        </dd>
      </div>
      <div>
        <dt>Adresă</dt>
        <dd>
          <strong>{keep(m.address)}</strong>
          <span>
            <Tel n={m.phone} />
          </span>
          <A href={m.map}>Vezi pe hartă</A>
        </dd>
      </div>
    </dl>
  )
}

async function Sections() {
  const all = await getSections()
  return (
    <ul className="cards">
      {all.map((s) => (
        <li key={s.slug} className="card">
          <div className="card-photo">
            <SectionPhoto image={s.card ?? s.image} alt="" sizes="(min-width: 960px) 25rem, (min-width: 640px) 50vw, 100vw" />
          </div>
          <div className="card-text">
            <h3>
              <A href={`/sectii/${s.slug}`}>{s.name}</A>
            </h3>
            <p>{keep(s.summary)}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

async function Hours() {
  const m = await getMuseum()
  return (
    <div className="hours-grid">
      <table>
        <thead className="sr-only">
          <tr>
            <th scope="col">Ziua</th>
            <th scope="col">Program</th>
          </tr>
        </thead>
        <tbody>
          {DAYS.map((d, i) => {
            const h = m.hours.week[i]
            return (
              <tr key={d} className={h ? undefined : 'is-closed'}>
                <th scope="row">{d}</th>
                <td>{h ? keep(`${short(h[0])}–${short(h[1])}`) : 'închis'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className="prose">
        <p>
          <OpenNow hours={m.hours} />
        </p>
        <p>
          <strong>Casa de bilete, program anunțat pentru 2025:</strong>{' '}
          {keep('9:00–16:20, cu ultima intrare la 16:20.')}
        </p>
        <p className="source">
          Programul de vizitare este afișat pe site-ul oficial, verificat la {m.checked}. Orarul casei de bilete vine
          din{' '}
          <A href={`${m.official}/index.php/evenimente/anunturi-importante-comunicate-de-presa/192-anunt-important`}>
            anunțul din 17 martie 2025
          </A>
          , valabil până la 31 decembrie 2025; un anunț mai nou nu este publicat.
        </p>
        <Missing text="programul de sărbători și confirmarea orarului casei de bilete pentru 2026." />
      </div>
    </div>
  )
}

async function Tickets() {
  const m = await getMuseum()
  return (
    <>
      <dl className="tickets">
        {m.tickets.map((t) => (
          <div key={t.label}>
            <dt>{t.label}</dt>
            <dd>{keep(t.price)}</dd>
          </div>
        ))}
      </dl>
      <p className="source">Prețuri din lista publicată la 10 ianuarie 2024, cea mai nouă de pe site-ul oficial.</p>
    </>
  )
}

async function Contact() {
  const m = await getMuseum()
  return (
    <div className="columns">
      <div>
        <h2>Adresă</h2>
        <p>
          {keep(m.address)}
          <br />
          {m.postcode}
        </p>
        <Actions links={[{ label: 'Vezi pe hartă', href: m.map }]} />
      </div>
      <div>
        <h2>Telefon și e-mail</h2>
        <p>
          Telefon și fax: <Tel n={m.phone} />
          <br />
          <a href={`mailto:${m.email}`}>{m.email}</a>
        </p>
        <Actions links={[{ label: 'Pagina de Facebook', href: m.facebook }]} />
      </div>
      <div>
        <h2>Program de vizitare</h2>
        <p>
          {keep(m.hoursText)}
          <br />
          {m.closedText}
        </p>
        <p>
          <OpenNow hours={m.hours} />
        </p>
      </div>
    </div>
  )
}

export const EventRow: React.FC<{ e: EventDoc; level?: 'h2' | 'h3' }> = ({ e, level = 'h3' }) => (
  <li>
    <p className="label">
      <EventDate start={e.start} end={e.end} />
    </p>
    <div>
      {React.createElement(level, null, <A href={`/evenimente/${e.slug}`}>{keep(e.title)}</A>)}
      <p>{keep(e.summary)}</p>
      <p className="label">{keep(e.place)}</p>
    </div>
  </li>
)

/** The newest event has a poster; the others are rows, newest first. */
async function Events({ limit, notice, link }: Of<'events'>) {
  const events = (await getEvents()).slice(0, limit)
  const poster = events.find((e) => e.image)
  return (
    <>
      <p className="intro">
        <Inline text={notice} />
      </p>
      <div className="events">
        <ul className="event-rows">
          {events.map((e) => (
            <EventRow key={e.id} e={e} />
          ))}
        </ul>
        {poster && (
          <figure>
            <Picture image={poster.image!} />
          </figure>
        )}
      </div>
      <Actions links={link && [link]} />
    </>
  )
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'visit':
      return <Visit />
    case 'sections':
      return <Sections />
    case 'hours':
      return <Hours />
    case 'tickets':
      return <Tickets />
    case 'contact':
      return <Contact />
    case 'notice':
      return (
        <p>
          <strong>{b.label}</strong> <Inline text={b.body} />
        </p>
      )
    case 'feature':
      return (
        <div className="feature">
          <Picture image={b.image} sizes="(min-width: 960px) 60vw, 100vw" />
          <div>
            <h2>{b.title}</h2>
            <Paragraphs body={b.body} />
            <A href={b.link.href} className="button">
              {b.link.label}
            </A>
          </div>
        </div>
      )
    case 'events':
      return <Events {...b} />
    case 'gallery':
      return (
        <ul className="gallery">
          {b.items.map((g) => (
            <li key={g.image.id}>
              <figure>
                <Picture image={g.image} sizes="(min-width: 960px) 40rem, 100vw" />
                <figcaption>{keep(g.caption)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )
    case 'prose':
      return (
        <div className="prose">
          <Paragraphs body={b.body} level={b.heading ? 'h3' : 'h2'} />
          <Actions links={b.links} />
        </div>
      )
    case 'columns':
      return (
        <div className="columns is-two">
          {b.items.map((c) => (
            <section key={c.title} id={c.anchor} className="prose">
              {React.createElement(b.heading ? 'h3' : 'h2', null, keep(c.title))}
              <Paragraphs body={c.body} />
              {c.missing && <Missing text={c.missing} />}
              <Actions links={c.links} />
            </section>
          ))}
        </div>
      )
    case 'objects':
      return (
        <ul className="objects">
          {b.items.map((o) => (
            <li key={o.href}>
              <Picture image={o.image} sizes="(min-width: 960px) 44rem, 100vw" />
              <div>
                <p className="label">{o.label}</p>
                <h2>{keep(o.title)}</h2>
                <Paragraphs body={o.body} />
                <Actions links={[{ label: 'Fișa de pe site-ul oficial', href: o.href }]} />
              </div>
            </li>
          ))}
        </ul>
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
          {b.intro && (
            <p className="intro">
              <Inline text={b.intro} />
            </p>
          )}
          <ul className="links">
            {b.items.map((l) => (
              <li key={l.href + l.label}>
                <A href={l.href}>{keep(l.label)}</A>
                {l.note && <small>{keep(l.note)}</small>}
              </li>
            ))}
          </ul>
        </>
      )
    case 'covers':
      return (
        <ul className="covers">
          {b.items.map((c) => (
            <li key={c.image.id}>
              <Picture image={c.image} />
              <h3>{keep(c.title)}</h3>
              <p>{keep(c.year)}</p>
            </li>
          ))}
        </ul>
      )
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
      <section
        key={i}
        id={b.anchor}
        className={`block block-${b.blockType}${b.tone ? ` tone-${b.tone}` : ''}${b.heading ? '' : ' no-heading'}`}
      >
        <div className="wrap">
          {b.heading && <h2 className="block-heading">{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
