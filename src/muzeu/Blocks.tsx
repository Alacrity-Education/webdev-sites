import React from 'react'
import { getEvents, getMuseum } from './content'
import { VisitPanel } from './Hero'
import type { Block, EventDoc, LinkItem } from './types'
import { A, Actions, Card, FortPlan, Inline, Paragraphs, Picture, keepRanges } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null
const More: React.FC<{ link?: LinkItem }> = ({ link }) => <Actions links={link && [link]} />

async function Locations({ intro }: Of<'locations'>) {
  const m = await getMuseum()
  return (
    <>
      <Intro text={intro} />
      <ul className="cards">
        {m.locations.map((l) => (
          <Card key={l.id} title={l.name} href={l.href} text={l.text}>
            <dl>
              <dt>Adresă</dt>
              <dd>
                {l.address} <A href={l.map}>Hartă</A>
              </dd>
              <dt>Program</dt>
              <dd className={l.hoursKnown ? undefined : 'todo'}>{keepRanges(l.hours)}</dd>
            </dl>
          </Card>
        ))}
      </ul>
    </>
  )
}

async function Tariffs() {
  const m = await getMuseum()
  const kinds = m.locations[0]!.fees.map((f) => f.label)
  return (
    <>
      <div className="scroll" tabIndex={0} role="region" aria-label="Tabel cu tarifele de vizitare">
        <table className="tariffs">
          <thead>
            <tr>
              <th scope="col">Bilet</th>
              {m.locations.map((l) => (
                <th scope="col" key={l.id}>
                  {l.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {kinds.map((k, i) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                {m.locations.map((l) => (
                  <td key={l.id}>{l.fees[i]!.price}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row">Ghidaj, la cerere</th>
              {m.locations.map((l) => (
                <td key={l.id}>
                  {l.guide.price}
                  {l.guide.label && <small> {l.guide.label}</small>}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="box">
        <h3>Bilet comun: {m.comboTicket.price}</h3>
        <p>{m.comboTicket.text}</p>
      </div>
      <div className="tariffs-extra">
        <div>
          <h3>Fotografiere și filmare</h3>
          <dl className="fees">
            {m.otherFees.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.price}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3>Închirierea spațiului pentru activități culturale</h3>
          <dl className="fees">
            {m.rentFees.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.price}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <details className="fold">
        <summary>Cine intră gratuit</summary>
        <ul>
          {m.free.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </details>
      <p className="checked">
        Tarife afișate pe <a href={`${m.official}tarife/`}>pagina oficială de tarife</a>, verificate
        pe {m.checked}.
      </p>
    </>
  )
}

/** The permanent exhibition in the order it is walked; on a room's page, the other rooms. */
async function Circuit({ intro, current, link }: Of<'circuit'>) {
  const m = await getMuseum()
  return (
    <>
      <Intro text={intro} />
      <ol className={`cards ${current ? 'is-four' : 'is-five'}`}>
        {m.rooms
          .filter((r) => r.slug !== current)
          .map((r) => (
            <Card
              key={r.slug}
              title={r.title}
              href={`/${r.slug}`}
              label={r.date}
              text={r.text}
              image={r.image}
            />
          ))}
      </ol>
      <More link={link} />
    </>
  )
}

const Prose: React.FC<Of<'prose'>> = ({
  heading,
  body,
  aside,
  image,
  caption,
  links,
  portrait,
}) => (
  <div className={`prose-grid${image || aside ? '' : ' is-single'}`}>
    <div className="prose">
      {(image || aside) && heading && <h2 className="block-heading">{heading}</h2>}
      <Paragraphs body={body} />
      <Actions links={links} />
    </div>
    {(image || aside) && (
      <div className="prose-side">
        {image && (
          <figure className={portrait ? 'is-portrait' : undefined}>
            <Picture image={image} sizes="(min-width: 960px) 40vw, 100vw" />
            {caption && <figcaption>{keepRanges(caption)}</figcaption>}
          </figure>
        )}
        {aside && (
          <div className="box">
            <Paragraphs body={aside} />
          </div>
        )}
      </div>
    )}
  </div>
)

const Facts: React.FC<Of<'facts'>> = ({ heading, intro, items, image, link }) => (
  <div className={`facts${image ? ' has-image' : ''}`}>
    {image && <Picture image={image} sizes="(min-width: 960px) 60vw, 100vw" />}
    <div>
      <FortPlan />
      {image && heading && <h2 className="block-heading">{heading}</h2>}
      <Intro text={intro} />
      <dl>
        {items.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      <More link={link} />
    </div>
  </div>
)

const EventCard: React.FC<{ e: EventDoc; hideKind?: boolean }> = ({ e, hideKind }) => (
  <Card
    title={e.title}
    href={e.body ? `/evenimente/${e.slug}` : e.source}
    label={<time dateTime={e.start}>{e.when}</time>}
    text={e.summary}
    image={e.image}
  >
    {!hideKind && <p className="note">{e.kind}</p>}
  </Card>
)

async function Events({ intro, limit, kind, link }: Of<'events'>) {
  const events = (await getEvents()).filter((e) => !kind || e.kind === kind)
  if (limit || kind)
    return (
      <>
        <Intro text={intro} />
        <ol className={`cards${limit ? '' : ' is-rows'}`}>
          {events.slice(0, limit).map((e) => (
            <EventCard key={e.id} e={e} hideKind={Boolean(kind)} />
          ))}
        </ol>
        <More link={link} />
      </>
    )
  const years = [...new Set(events.map((e) => e.start.slice(0, 4)))]
  return (
    <>
      <Intro text={intro} />
      {years.map((y) => (
        <section key={y} className="year" aria-labelledby={`an-${y}`}>
          <h2 id={`an-${y}`}>{y}</h2>
          <ol className="cards is-rows">
            {events
              .filter((e) => e.start.startsWith(y))
              .map((e) => (
                <EventCard key={e.id} e={e} />
              ))}
          </ol>
        </section>
      ))}
      <More link={link} />
    </>
  )
}

async function Collections({ intro, current, link }: Of<'collections'>) {
  const m = await getMuseum()
  return (
    <>
      <Intro text={intro} />
      <ul className={`cards ${current ? 'is-four' : 'is-five'}`}>
        {m.collections
          .filter((c) => c.slug !== current)
          .map((c) => (
            <Card
              key={c.slug}
              title={c.title}
              href={`/${c.slug}`}
              label={c.countLabel}
              text={c.text}
              image={c.image}
            />
          ))}
      </ul>
      <More link={link} />
    </>
  )
}

const Timeline: React.FC<Of<'timeline'>> = ({ intro, items }) => (
  <>
    <Intro text={intro} />
    <ol className="timeline">
      {items.map((t) => (
        <li key={t.date + t.text.slice(0, 20)}>
          <p className="t-date">{t.date}</p>
          <div>
            {t.title && <h3>{t.title}</h3>}
            <p>
              <Inline text={t.text} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  </>
)

const Gallery: React.FC<Of<'gallery'>> = ({ intro, items }) => (
  <>
    <Intro text={intro} />
    <ul className="gallery">
      {items.map((g) => (
        <li key={g.image.id}>
          <figure>
            <Picture image={g.image} sizes="(min-width: 960px) 33vw, 100vw" />
            <figcaption>{keepRanges(g.caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </>
)

const Workshops: React.FC<Of<'workshops'>> = ({ intro, items }) => (
  <>
    <Intro text={intro} />
    <ul className="cards">
      {items.map((w) => (
        <Card key={w.title} title={w.title} text={w.text}>
          <dl className="pairs">
            <div>
              <dt>Clase</dt>
              <dd>{w.grades}</dd>
            </div>
            <div>
              <dt>Durată</dt>
              <dd>{w.duration}</dd>
            </div>
            <div>
              <dt>Grup</dt>
              <dd>{w.max}</dd>
            </div>
            <div>
              <dt>Taxă</dt>
              <dd>
                {w.type === 1 ? '20' : '25'} lei/participant (tip {w.type})
              </dd>
            </div>
            {w.place && (
              <div>
                <dt>Loc</dt>
                <dd>{w.place}</dd>
              </div>
            )}
            {w.contact && (
              <div>
                <dt>Contact</dt>
                <dd>{w.contact}</dd>
              </div>
            )}
          </dl>
        </Card>
      ))}
    </ul>
  </>
)

const render = (b: Block) => {
  switch (b.blockType) {
    case 'visit':
      return <VisitPanel />
    case 'locations':
      return <Locations {...b} />
    case 'tariffs':
      return <Tariffs />
    case 'circuit':
      return <Circuit {...b} />
    case 'prose':
      return <Prose {...b} />
    case 'facts':
      return <Facts {...b} />
    case 'events':
      return <Events {...b} />
    case 'collections':
      return <Collections {...b} />
    case 'timeline':
      return <Timeline {...b} />
    case 'gallery':
      return <Gallery {...b} />
    case 'workshops':
      return <Workshops {...b} />
    case 'list':
      return (
        <>
          <Intro text={b.intro} />
          {React.createElement(
            b.ordered ? 'ol' : 'ul',
            { className: 'plain-list' },
            b.items.map((t) => (
              <li key={t}>
                <Inline text={t} />
              </li>
            )),
          )}
        </>
      )
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="link-list">
            {b.items.map((l) => (
              <li key={l.href + l.label}>
                <A href={l.href}>{l.label}</A>
                {l.note && <span>{l.note}</span>}
              </li>
            ))}
          </ul>
        </>
      )
    case 'table':
      return (
        <>
          <Intro text={b.intro} />
          <div className="scroll" tabIndex={0} role="region" aria-label={b.heading ?? 'Tabel'}>
            <table>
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
                    <th scope="row">{r[0]}</th>
                    {r.slice(1).map((c, i) => (
                      <td key={i}>
                        <Inline text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )
    case 'notice':
      return (
        <div className="box">
          <Paragraphs body={b.body} />
        </div>
      )
    case 'missing':
      return (
        <p className="todo">
          <strong>De completat de muzeu:</strong> {keepRanges(b.body)}
        </p>
      )
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

/** Next to a picture the title belongs with the text, so those blocks print it themselves. */
const ownsHeading = (b: Block) =>
  (b.blockType === 'prose' && Boolean(b.image || b.aside)) ||
  (b.blockType === 'facts' && Boolean(b.image))

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section
        key={i}
        id={b.anchor}
        className={`block block-${b.blockType}${b.tone ? ` tone-${b.tone}` : ''}`}
      >
        <div className="wrap">
          {b.heading && !ownsHeading(b) && <h2 className="block-heading">{b.heading}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
