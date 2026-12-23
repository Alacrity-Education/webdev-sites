import Link from 'next/link'
import React from 'react'
import { CardPhoto } from '@/components/Card'
import { GalleryView } from '@/components/GalleryView'
import { A, Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { RequestList } from '@/components/RequestList'
import { getCatalog, getGlobal } from '@/data/site'
import type { Block, Contact, Gallery } from '@/types'

const OFFICIAL_FORM = 'https://www.condor-camp.ro/cerere-de-oferta'

const Hours: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    {c.hours.map((h) => (
      <p key={h}>{h}</p>
    ))}
    <p className="muted">Sunați înainte de a veni.</p>
  </>
)

const Render: React.FC<{ block: Block; c: Contact }> = async ({ block: b, c }) => {
  switch (b.blockType) {
    case 'groups':
      return (
        <>
          <div className="find">
            <div>
              <h2>{b.title}</h2>
              <p>{b.text}</p>
            </div>
            <form action="/produse" className="search" role="search">
              <label htmlFor="q">Căutați în produse</label>
              <div>
                <input autoComplete="off" id="q" name="q" placeholder="de exemplu: vestă" type="search" />
                <button className="btn" type="submit">
                  Căutați
                </button>
              </div>
            </form>
          </div>
          <ul className="cards">
            {b.items.map((g) => (
              <li className="card" key={g.href}>
                <Link className="card-link" href={g.href}>
                  <CardPhoto media={g.photo} />
                  <h3>{joined(g.title)}</h3>
                </Link>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{joined(l.label)}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </>
      )
    case 'parachutes': {
      const kinds = (await getCatalog()).filter((x) => x.group === 'parasute' && x.products.length)
      return (
        <>
          <h2>{b.title}</h2>
          <p className="measure">
            <Md>{b.text}</Md>
          </p>
          <ul className="tiles">
            {kinds.map((k, i) => {
              const photo = i ? k.products[0]!.photos[0]! : b.personal
              return (
                <li key={k.id}>
                  <Link href={`/parasute#${k.slug}`}>
                    <Picture className={photo.cover ? undefined : 'contain'} media={{ ...photo, alt: '' }} />
                    <span>{k.title.replace(/^Parașute p/, 'P')}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </>
      )
    }
    case 'steps':
      return (
        <>
          <h2>{b.title}</h2>
          <ol className="steps">
            {b.items.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>
                  <Md>{s.text}</Md>
                </p>
              </li>
            ))}
          </ol>
          <p className="note">
            <Md>{b.note}</Md>
          </p>
          {b.link && (
            <p>
              <A className="more" href={b.link.href}>
                {b.link.label}
              </A>
            </p>
          )}
        </>
      )
    case 'columns':
      return (
        <>
          {b.title && <h2>{b.title}</h2>}
          <div className="columns">
            {b.columns.map((col) => (
              <section key={col.title}>
                {b.title ? <h3>{col.title}</h3> : <h2>{col.title}</h2>}
                <Paragraphs text={col.text} />
                {col.list && (
                  <ul className="dots">
                    {col.list.map((l) => (
                      <li key={l}>
                        <Md>{l}</Md>
                      </li>
                    ))}
                  </ul>
                )}
                {col.link && (
                  <p>
                    <A className="more" href={col.link.href}>
                      {col.link.label}
                    </A>
                  </p>
                )}
              </section>
            ))}
          </div>
        </>
      )
    case 'text':
      return (
        <div className={b.photo ? 'beside' : undefined}>
          <div>
            {b.title && <h2>{b.title}</h2>}
            <Paragraphs text={b.text} />
            {b.list && (
              <ul className="dots">
                {b.list.map((l) => (
                  <li key={l}>
                    <Md>{l}</Md>
                  </li>
                ))}
              </ul>
            )}
            <Buttons actions={b.links} />
          </div>
          {b.photo && <Picture media={b.photo} />}
        </div>
      )
    case 'partners':
      return (
        <>
          <h2>{b.title}</h2>
          <ul className="partners">
            {b.items.map((p) => (
              <li key={p.name}>
                <Picture media={{ ...p.logo, alt: '' }} />
                <span>{p.name}</span>
              </li>
            ))}
          </ul>
        </>
      )
    case 'facts':
      return (
        <>
          <h2>{b.title}</h2>
          <dl className="facts">
            {b.items.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  <Md>{f.value}</Md>
                </dd>
              </div>
            ))}
          </dl>
        </>
      )
    case 'call':
      return (
        <div className="call">
          <div>
            <h2>{b.title}</h2>
            <p>
              <a className="big" href={c.phone.href}>
                {c.phone.label}
              </a>
            </p>
            <p>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </div>
          <div>
            <h3>Program</h3>
            <Hours c={c} />
          </div>
          <div>
            <h3>Adresa</h3>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A href="/contact">Contact</A>
            </p>
          </div>
        </div>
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
            <p>
              Pentru clarificări la comenzi: <a href={c.orderPhone.href}>{c.orderPhone.label}</a>
            </p>
            <p>
              Fax: <span className="nowrap">{c.fax}</span>
            </p>
            <h2>E-mail</h2>
            <p>
              <a className="big" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </section>
          <section>
            <h2>Adresa</h2>
            <p>{c.name}</p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A href={c.map}>Căutați adresa pe hartă</A>
            </p>
          </section>
          <section>
            <h2>Program</h2>
            <Hours c={c} />
          </section>
        </div>
      )
    case 'request':
      return (
        <div className="columns request-columns">
          <section>
            <h2>Lista dumneavoastră</h2>
            <RequestList email={c.email} />
          </section>
          <section>
            <h2>Alte căi</h2>
            <p>
              Telefon: <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>
              Fax: <span className="nowrap">{c.fax}</span>
            </p>
            <p>
              E-mail: <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              <A href={OFFICIAL_FORM}>Formularul de pe condor-camp.ro</A>
            </p>
          </section>
        </div>
      )
    case 'gallery':
      return <GalleryView {...await getGlobal<Gallery>('gallery')} />
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const c = await getGlobal<Contact>('contact')
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} data-tone={b.tone} key={i}>
      <div className="wrap">
        <Render block={b} c={c} />
      </div>
    </div>
  ))
}
