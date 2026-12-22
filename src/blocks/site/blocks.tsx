import React from 'react'

import { anchorOf, getChamber, getMap, type LinkItem } from '@/components/site/content'
import { LeaveList, OpenNow, RosterList } from '@/components/site/live'
import { NotaryFinder } from '@/components/site/NotaryFinder'
import { A, Buttons, Missing, nb, type Piece, Pieces, Rich, Section, type Common } from '@/components/site/ui'

const tel = (phone: string) => `tel:${phone.replace(/ /g, '')}`

/** The map of the counties: every town leads to its notary offices. The site's one motif. */
const CountyMap: React.FC = async () => {
  const m = await getMap()
  return (
    <svg className="map" viewBox={`0 0 ${m.width} ${m.height}`} role="group" aria-label="Harta orașelor cu birouri notariale">
      {m.counties.map((c) => (
        <path key={c.name} d={c.d} />
      ))}
      {m.towns.map((t) => {
        const [first, ...rest] = t.name.split(' ')
        const left = t.side === 'left'
        return (
          <a key={t.name} href={`/birouri-notariale#${anchorOf(t.name)}`} aria-label={`Birouri notariale în ${t.name}`}>
            <circle className="map__hit" cx={t.x} cy={t.y} r="26" />
            <circle className="map__dot" cx={t.x} cy={t.y} r="7" />
            {t.side === 'below' || t.side === 'above' ? (
              <text y={t.y} textAnchor="middle">
                <tspan x={t.x - 12} dy={t.side === 'above' ? '-1.6em' : '1.35em'}>
                  {first}
                </tspan>
                <tspan x={t.x - 12} dy="1.05em">
                  {rest.join(' ')}
                </tspan>
              </text>
            ) : (
              <text x={t.x + (left ? -13 : 13)} y={t.y} dy="0.35em" textAnchor={left ? 'end' : 'start'}>
                {t.name}
              </text>
            )}
          </a>
        )
      })}
    </svg>
  )
}

export const HomeHero: React.FC<{ title: string; lead: string; links: LinkItem[] }> = async (p) => (
  <section className="home-hero">
    <div className="wrap">
      <div className="home-hero__text">
        <h1>{nb(p.title)}</h1>
        <p className="lead">{nb(p.lead)}</p>
        <Buttons links={p.links} />
      </div>
      <div className="home-hero__map">
        <CountyMap />
        <p className="small">{(await getMap()).credit}</p>
      </div>
    </div>
  </section>
)

export const PageHero: React.FC<{ title: string; lead?: string; parent?: LinkItem }> = (p) => (
  <section className="page-hero">
    <div className="wrap">
      {p.parent && (
        <p className="page-hero__parent">
          <A href={p.parent.href}>{p.parent.label}</A>
        </p>
      )}
      <h1>{nb(p.title)}</h1>
      {p.lead && (
        <p className="lead">
          <Rich text={p.lead} />
        </p>
      )}
    </div>
  </section>
)

export const Prose: React.FC<Common & { body: Piece[] }> = ({ body, ...rest }) => (
  <Section {...rest}>
    <div className="prose">
      <Pieces items={body} />
    </div>
  </Section>
)

/** Links to pages with one sentence each. */
export const Directory: React.FC<Common & { items: { title: string; text: string; href: string }[] }> = ({
  items,
  ...rest
}) => (
  <Section {...rest}>
    <ul className="directory">
      {items.map((c) => (
        <li key={c.title}>
          <h3>
            <A href={c.href}>{nb(c.title)}</A>
          </h3>
          <p>{nb(c.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)

/** Label on the left, content on the right. */
export const Rows: React.FC<
  Common & { items: { title: string; meta?: string; body?: Piece[]; links?: LinkItem[] }[] }
> = ({ items, ...rest }) => (
  <Section {...rest}>
    <div className="rows">
      {items.map((r) => (
        <article key={r.title + r.meta} className="row">
          <div>
            <h3>{nb(r.title)}</h3>
            {r.meta && <p className="small">{nb(r.meta)}</p>}
          </div>
          <div className="prose">
            <Pieces items={r.body} />
            <Buttons links={r.links} line />
          </div>
        </article>
      ))}
    </div>
  </Section>
)

const Table: React.FC<{ columns: string[]; rows: string[][]; caption?: string; fees?: boolean }> = ({
  columns,
  rows,
  caption,
  fees,
}) => (
  <table className={fees ? 'table table--fees' : 'table'}>
    {caption && <caption>{caption}</caption>}
    <thead>
      <tr>
        {columns.map((c) => (
          <th key={c} scope="col">
            {c}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r.join()}>
          {r.map((cell, i) =>
            i === 0 ? (
              <th key={i} scope="row">
                {nb(cell)}
              </th>
            ) : (
              <td key={i} data-label={columns[i]}>
                {nb(cell)}
              </td>
            ),
          )}
        </tr>
      ))}
    </tbody>
  </table>
)

/** Fees of one or more of the chamber's services, from chamber.json. */
export const Fees: React.FC<Common & { services: string[] }> = async ({ services, ...rest }) => {
  const c = await getChamber()
  return (
    <Section {...rest}>
      {services.map((s) => (
        <Table
          key={s}
          caption={services.length > 1 ? c.services[s]!.name : undefined}
          fees
          columns={['Operațiunea', 'Tarif, cu TVA']}
          rows={c.services[s]!.fees.map((f) => [f.operation, f.fee])}
        />
      ))}
    </Section>
  )
}

export const Council: React.FC<Common> = async (rest) => (
  <Section {...rest}>
    <Table
      columns={['Numele', 'Funcția', 'Circumscripția judecătoriei']}
      rows={(await getChamber()).council.map((m) => [m.name, m.role, m.court])}
    />
  </Section>
)

/** The chamber's own offices. `short` leaves out what only the contact page needs. */
export const Offices: React.FC<Common & { short?: boolean }> = async ({ short, ...rest }) => {
  const c = await getChamber()
  return (
    <Section {...rest}>
      <ul className="cards cards--two">
        {c.offices.map((o) => (
          <li key={o.town} className="card">
            <h3>{nb(o.title)}</h3>
            <address>
              {o.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
            </address>
            <dl>
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a href={tel(o.phone)}>{nb(o.phone)}</a>
                </dd>
              </div>
              {!short && o.phone2 && (
                <div>
                  <dt>{o.phone2Label}</dt>
                  <dd>
                    <a href={tel(o.phone2)}>{nb(o.phone2)}</a>
                  </dd>
                </div>
              )}
              {!short && (
                <div>
                  <dt>Fax</dt>
                  <dd>{nb(o.fax)}</dd>
                </div>
              )}
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${o.email}`}>{o.email}</a>
                </dd>
              </div>
              <div>
                <dt>Servicii</dt>
                <dd>{o.services}</dd>
              </div>
              {!short && (
                <div>
                  <dt>Judecătoriile din județul {o.county}</dt>
                  <dd>{o.courts}</dd>
                </div>
              )}
            </dl>
            {!short && (
              <p className="card__more">
                <A href={o.map}>Caută strada pe hartă</A>
              </p>
            )}
          </li>
        ))}
      </ul>
      <p className="hours">
        <strong>Program: {nb(c.hours.text)}.</strong> <OpenNow hours={c.hours.open} />
        <br />
        Apostilă și supralegalizare: cererile se depun {nb(c.services.apostila!.receive!)}, actele se ridică{' '}
        {nb(c.services.apostila!.release!)}, a doua zi după depunere.
      </p>
    </Section>
  )
}

export const Payment: React.FC<Common> = async (rest) => {
  const { payment: p } = await getChamber()
  return (
    <Section {...rest}>
      <dl className="facts">
        <div>
          <dt>Titular</dt>
          <dd>{p.holder}</dd>
        </div>
        <div>
          <dt>IBAN</dt>
          <dd className="iban">{p.iban}</dd>
        </div>
        <div>
          <dt>Banca</dt>
          <dd>{p.bank}</dd>
        </div>
        <div>
          <dt>Cod fiscal</dt>
          <dd>{p.fiscalCode}</dd>
        </div>
      </dl>
    </Section>
  )
}

export const Leaves: React.FC<Common> = async (rest) => {
  const c = await getChamber()
  return (
    <Section {...rest}>
      <LeaveList leaves={c.leaves} read={c.read} />
    </Section>
  )
}

/** Shows the roster in chamber.json; while that is empty, the note about what is missing. */
export const Roster: React.FC<Common> = async ({ missing, ...rest }) => {
  const { roster } = await getChamber()
  return <Section {...rest}>{roster.length ? <RosterList roster={roster} /> : <Missing text={missing} />}</Section>
}

export const Notaries: React.FC<Common> = async (rest) => {
  const c = await getChamber()
  return (
    <Section {...rest}>
      <NotaryFinder towns={c.towns.map((t) => ({ ...t, id: anchorOf(t.name) }))} leaves={c.leaves} />
    </Section>
  )
}

/** Documents and forms on the official site. `fold` keeps only the first group open. */
export const Docs: React.FC<Common & { fold?: boolean; groups: { title?: string; items: LinkItem[] }[] }> = ({
  groups,
  fold,
  ...rest
}) => (
  <Section {...rest}>
    <div className="docs">
      {groups.map((g, i) => {
        const list = (
          <ul>
            {g.items.map((d) => (
              <li key={d.href}>
                <A href={d.href}>{nb(d.label)}</A>
              </li>
            ))}
          </ul>
        )
        return fold ? (
          <details key={g.title} open={i === 0}>
            <summary>
              <h3>{g.title}</h3>
            </summary>
            {list}
          </details>
        ) : (
          <div key={g.title ?? i} className="docs__group">
            {g.title && <h3>{g.title}</h3>}
            {list}
          </div>
        )
      })}
    </div>
  </Section>
)

/** Numbered steps. */
export const Steps: React.FC<Common & { items: string[] }> = ({ items, ...rest }) => (
  <Section {...rest}>
    <ol className="steps">
      {items.map((t) => (
        <li key={t}>
          <Rich text={t} />
        </li>
      ))}
    </ol>
  </Section>
)

export const Motto: React.FC<{ source: string }> = async ({ source }) => (
  <section className="motto">
    <div className="wrap">
      <blockquote>„{(await getChamber()).motto}”</blockquote>
      <p>{source}</p>
    </div>
  </section>
)
