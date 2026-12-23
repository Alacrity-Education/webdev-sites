import Link from 'next/link'
import React from 'react'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Action, Block, Contact, Table } from '@/types'

const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Strada Zaharia Bârsan 24, Cluj-Napoca')

const More: React.FC<{ link?: Action }> = ({ link }) =>
  link ? (
    <p>
      <A className="more" href={link.href}>
        {link.label}
      </A>
    </p>
  ) : null

const Phone: React.FC<{ p: Action }> = ({ p }) => (
  <p>
    <a className="big" href={p.href}>
      {p.label}
    </a>
  </p>
)

/** "10^9" as a raised figure. */
const Value: React.FC<{ children: string }> = ({ children }) => (
  <>{joined(children).split(/\^(\d+)/).map((s, i) => (i % 2 ? <sup key={i}>{s}</sup> : s))}</>
)

const DataTable: React.FC<{ t: Table; name: string }> = ({ t, name }) => (
  <table data-cols={t.head.length}>
    <caption className="sr">{name}</caption>
    <thead>
      <tr>
        {t.head.map((h) => (
          <th key={h} scope="col">
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {t.rows.map((r, n) => (
        <tr key={n}>
          {r.map((cell, i) =>
            i === 0 ? (
              <th key={i} scope="row">
                <Md>{cell}</Md>
              </th>
            ) : (
              <td data-label={t.head[i]} key={i}>
                {joined(cell)}
              </td>
            ),
          )}
        </tr>
      ))}
    </tbody>
  </table>
)

const Tables: React.FC<{ b: Extract<Block, { blockType: 'tables' }> }> = ({ b }) => {
  const single = b.items.length === 1
  return (
    <>
      <h2>{b.title}</h2>
      {b.text && <p className="text">{b.text}</p>}
      <div className={b.image ? 'with-picture' : single ? undefined : 'tables'}>
        {b.items.map((t) => (
          <section id={single ? undefined : t.id} key={t.id}>
            {t.title && !single && <h3>{t.title}</h3>}
            {t.text && <p>{joined(t.text)}</p>}
            {t.fold ? (
              <details>
                <summary>{t.fold}</summary>
                <DataTable name={`${b.title}, ${t.title}: ${t.fold}`} t={t} />
              </details>
            ) : (
              <DataTable name={[b.title, single ? '' : t.title].filter(Boolean).join(', ')} t={t} />
            )}
            <More link={t.link} />
          </section>
        ))}
        {b.image && <Picture media={b.image} />}
      </div>
    </>
  )
}

const Render: React.FC<{ block: Block; c: Contact }> = ({ block: b, c }) => {
  switch (b.blockType) {
    case 'products':
      return (
        <>
          <h2>{b.title}</h2>
          <p>{b.note}</p>
          <ul className="products">
            {b.items.map((i) => (
              <li key={i.href}>
                <Link href={i.href}>
                  <Picture media={i.image} />
                  <div>
                    <p className="kind">{i.kind}</p>
                    <h3>{i.label}</h3>
                    <p>{i.text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )
    case 'models':
      return (
        <div className="models">
          <div>
            <h2>{b.title}</h2>
            {b.text && <p>{b.text}</p>}
            <More link={b.link} />
          </div>
          <dl>
            {b.items.map((i) => (
              <div key={i.brand}>
                <dt>{i.brand}</dt>
                <dd>
                  <ul>
                    {i.models.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )
    case 'columns':
      return (
        <div className="columns">
          {b.columns.map((col) => (
            <section key={col.title}>
              <h2>{col.title}</h2>
              <Paragraphs text={col.text} />
              <More link={col.link} />
            </section>
          ))}
        </div>
      )
    case 'specs':
      return (
        <>
          <h2>{b.title}</h2>
          <p>{b.note}</p>
          <div className="specs">
            {b.groups.map((g) => (
              <section key={g.title}>
                <h3>{g.title}</h3>
                <dl>
                  {g.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>
                        <Value>{v}</Value>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </>
      )
    case 'tables':
      return <Tables b={b} />
    case 'feature':
      return (
        <div className="feature">
          <Picture media={b.image} />
          <div>
            <h2>{b.title}</h2>
            <Paragraphs text={b.text} />
            <More link={b.link} />
          </div>
        </div>
      )
    case 'list':
      return (
        <div className="services">
          <div>
            <h2>{b.title}</h2>
            <ul>
              {b.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{b.title2}</h2>
            <p>{b.text}</p>
          </div>
        </div>
      )
    case 'placeholder':
      return (
        <p className="placeholder">
          <strong>De completat:</strong> {b.text}
        </p>
      )
    case 'ask': {
      const area = c.phones.find((p) => p.area === b.area)
      return (
        <>
          <h2>{b.title}</h2>
          <div className="columns">
            <section>
              <h3>Telefon</h3>
              <Phone p={c.main} />
              {area?.items.map((p) => <Phone key={p.href} p={p} />)}
            </section>
            <section>
              <h3>E-mail</h3>
              <p>
                <a className="big" href={`mailto:${c.email}${b.subject ? `?subject=${encodeURIComponent(b.subject)}` : ''}`}>
                  {c.email}
                </a>
              </p>
            </section>
            <section>
              <h3>Adresa</h3>
              {c.address.map((l) => (
                <p key={l}>{joined(l)}</p>
              ))}
              <p>Sunați înainte de a veni.</p>
            </section>
          </div>
        </>
      )
    }
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Telefon</h2>
            <h3>Toate domeniile</h3>
            <Phone p={c.main} />
            {c.phones.map((g) => (
              <React.Fragment key={g.area}>
                <h3>{g.area}</h3>
                {g.items.map((p) => (
                  <Phone key={p.href} p={p} />
                ))}
              </React.Fragment>
            ))}
            {c.fax.map((f) => (
              <React.Fragment key={f.label}>
                <h3>Fax {f.area}</h3>
                <p className="big">{f.label}</p>
              </React.Fragment>
            ))}
          </section>
          <section>
            <h2>E-mail</h2>
            <p>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
            <h2>Adresa</h2>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A href={MAP}>Căutați adresa pe hartă</A>
            </p>
          </section>
          <section>
            <h2>Program</h2>
            <p>Sunați înainte de a veni.</p>
            <p className="placeholder">
              <strong>De completat:</strong> programul de lucru.
            </p>
            <h2>Date de identificare</h2>
            <p>{c.name}</p>
            <p className="placeholder">
              <strong>De completat:</strong> CUI și numărul de la Registrul Comerțului.
            </p>
          </section>
        </div>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.id} key={i}>
      <div className="wrap">
        <Render block={b} c={c} />
      </div>
    </div>
  ))
}
