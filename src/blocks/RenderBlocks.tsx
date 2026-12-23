import React from 'react'
import { Devices } from '@/components/Devices'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Block, Contact, DeviceGroup, Fact, Titled, Unit } from '@/types'

const Dots: React.FC<{ list?: string[] }> = ({ list }) =>
  list ? (
    <ul className="dots">
      {list.map((l, i) => (
        <li key={i}>
          <Md>{l}</Md>
        </li>
      ))}
    </ul>
  ) : null

const More: React.FC<{ link?: Titled['link'] }> = ({ link }) =>
  link ? (
    <p>
      <A className="more" href={link.href}>
        {link.label}
      </A>
    </p>
  ) : null

const Missing: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="placeholder">
      <strong>De completat:</strong> {text}
    </p>
  ) : null

const Facts: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{joined(f.label)}</dt>
        <dd>{joined(f.value)}</dd>
      </div>
    ))}
  </dl>
)

/** The units in order of voltage; the bar under each is drawn to the same 300 kV scale. */
const Units: React.FC<{ items: Unit[]; small?: boolean }> = ({ items, small }) => (
  <ul className={small ? 'units units-small' : 'units'}>
    {items.map((u) => (
      <li key={u.href}>
        <A href={u.href}>
          <span className="unit-photo">
            <Picture media={u.image} />
          </span>
          <span className="unit-bar" style={{ '--kv': u.kv / 300 } as React.CSSProperties} />
          <span className="unit-kv">{u.kv}&nbsp;kV</span>
          <strong>{joined(u.name)}</strong>
          <span className="muted">{u.kind}</span>
        </A>
      </li>
    ))}
  </ul>
)

const Render: React.FC<{ block: Block; c: Contact; devices: DeviceGroup[] }> = ({ block: b, c, devices }) => {
  const title = b.title && <h2>{joined(b.title)}</h2>
  switch (b.blockType) {
    case 'units':
    case 'others':
      return (
        <>
          {title}
          {b.text && <p>{b.text}</p>}
          <Units items={b.items} small={b.blockType === 'others'} />
        </>
      )
    case 'compare':
      return (
        <>
          {title}
          <table className="compare">
            <thead>
              <tr>
                <td />
                {b.cols.map((h) => (
                  <th key={h.href} scope="col">
                    <A href={h.href}>{joined(h.label)}</A>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{joined(r.label)}</th>
                  {r.values.map((v, i) => (
                    <td data-unit={b.cols[i]!.label} key={b.cols[i]!.href}>
                      <span>{joined(v)}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">{b.note}</p>
        </>
      )
    case 'steps':
      return (
        <>
          {title}
          {b.text && <p>{b.text}</p>}
          <ol className={b.items.length > 5 ? 'steps steps-long' : 'steps'}>
            {b.items.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{joined(s.text)}</p>
              </li>
            ))}
          </ol>
          <More link={b.link} />
        </>
      )
    case 'timeline':
      return (
        <>
          {title}
          <ol className="timeline">
            {b.items.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{joined(s.text)}</p>
              </li>
            ))}
          </ol>
        </>
      )
    case 'finder':
      return (
        <div className={b.aside ? 'finder finder-two' : 'finder'}>
          <div>
            {title}
            <p>{b.text}</p>
            <form action="/servicii/aparate-deservite" className="search" role="search">
              <label htmlFor="cauta">Model sau producător</label>
              <div>
                <input autoComplete="off" id="cauta" name="q" placeholder="de exemplu: Mobilett" type="search" />
                <button className="btn" type="submit">
                  Căutați
                </button>
              </div>
            </form>
            <More link={{ label: 'Toată lista', href: '/servicii/aparate-deservite' }} />
          </div>
          {b.aside && (
            <section>
              <h2>{b.aside.title}</h2>
              <Paragraphs text={b.aside.text} />
              <More link={b.aside.link} />
            </section>
          )}
        </div>
      )
    case 'devices':
      return <Devices groups={devices} />
    case 'columns':
      return (
        <>
          {title}
          {b.text && <p>{b.text}</p>}
          <div className={b.columns.length === 4 ? 'columns four' : 'columns'}>
            {b.columns.map((col) => {
              const H = b.title ? 'h3' : 'h2'
              return (
                <section id={col.id} key={col.title}>
                  <H>{joined(col.title)}</H>
                  <Paragraphs text={col.text} />
                  <Dots list={col.list} />
                  <Missing text={col.placeholder} />
                  <More link={col.link} />
                </section>
              )
            })}
          </div>
        </>
      )
    case 'lists':
      return (
        <>
          {title}
          {b.text && (
            <p>
              <Md>{b.text}</Md>
            </p>
          )}
          <div className="columns">
            {b.items.map((i) => (
              <section key={i.title}>
                <h3>{i.title}</h3>
                {i.text && <p className="muted">{i.text}</p>}
                <Dots list={i.list} />
              </section>
            ))}
          </div>
        </>
      )
    case 'fold':
      return (
        <>
          {title}
          <p>
            <Md>{b.text!}</Md>
          </p>
          {b.items.map((i) => (
            <details key={i.title}>
              <summary>{i.title}</summary>
              <Dots list={i.list} />
            </details>
          ))}
        </>
      )
    case 'cards':
      return (
        <>
          {title}
          <ul className="cards">
            {b.items.map((i) => (
              <li key={i.href}>
                <A href={i.href}>
                  {i.image && (
                    <span className="card-photo">
                      <Picture media={i.image} />
                    </span>
                  )}
                  <strong>{i.label}</strong>
                  <span>{i.text}</span>
                </A>
              </li>
            ))}
          </ul>
        </>
      )
    case 'text':
      return (
        <div className={b.image ? 'text with-image' : 'text'}>
          <div>
            {title}
            <Paragraphs text={b.text} />
            <Dots list={b.list} />
            <More link={b.link} />
          </div>
          {b.image && <Picture media={b.image} />}
        </div>
      )
    case 'spec':
      return (
        <div className="spec">
          <div>
            <h2 className="sr">Descriere</h2>
            <Paragraphs text={b.text} />
          </div>
          <div>
            {title}
            <Facts items={b.items} />
            {b.note && <p className="note">{b.note}</p>}
          </div>
        </div>
      )
    case 'facts':
      return (
        <div className="spec">
          <div>
            {title}
            <p>{b.text}</p>
          </div>
          <div>
            <Facts items={b.items} />
            <p className="note">{b.note}</p>
          </div>
        </div>
      )
    case 'gallery':
      return (
        <>
          {title}
          {b.text && (
            <p>
              <Md>{b.text}</Md>
            </p>
          )}
          <ul className="gallery">
            {b.items.map((i) => (
              <li key={i.id}>
                <Picture media={i} />
              </li>
            ))}
          </ul>
        </>
      )
    case 'map':
      return (
        <div className="area">
          <picture>
            <source media="(max-width: 47.99rem)" srcSet="/arie-acoperire-mic.svg" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Harta României, cu județele din listă colorate" height={426} src="/arie-acoperire.svg" width={604} />
          </picture>
          <div>
            {title}
            <ul>
              {b.items.map((i) => (
                <li key={i}>{joined(i)}</li>
              ))}
            </ul>
            <p>{joined(b.text)}</p>
            <Missing text={b.placeholder} />
          </div>
        </div>
      )
    case 'names':
      return (
        <>
          {title}
          {b.text && <p>{b.text}</p>}
          <ul className="names">
            {b.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </>
      )
    case 'contact':
      return (
        <div className="columns">
          <section>
            <h2>Telefon</h2>
            <p>
              <a className="big" href={c.phone.href}>
                {c.phone.label}
              </a>
            </p>
            <p>Fax {c.fax}</p>
            <h2>E-mail</h2>
            <p>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </section>
          <section>
            <h2>Sediul</h2>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A className="more" href={c.map}>
                Radiomed pe Google Maps
              </A>
            </p>
            <h2>Program</h2>
            <p>Sunați înainte de a veni.</p>
            <Missing text="programul de lucru." />
          </section>
          <section>
            <h2>Pentru o reparație</h2>
            <p>Spuneți-ne modelul aparatului și localitatea. Țineți la îndemână Autorizația de Utilizare eliberată de CNCAN.</p>
            <h2>Date de identificare</h2>
            <p>{c.name}</p>
            <p>CUI {c.cui}</p>
            <p>Registrul Comerțului {c.registration}</p>
            <p>Capital social {c.capital}</p>
          </section>
        </div>
      )
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const [c, devices] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<DeviceGroup[]>('devices')])
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} id={b.id} key={i}>
      <div className="wrap">
        <Render block={b} c={c} devices={devices} />
      </div>
    </div>
  ))
}
