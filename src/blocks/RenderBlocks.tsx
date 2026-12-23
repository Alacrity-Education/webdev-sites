import React from 'react'
import { Catalog } from '@/components/Catalog'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import { Message } from '@/components/Message'
import { getGlobal } from '@/data/site'
import type { Block, Contact, Group, Offer, Offers, Photo, Vehicles } from '@/types'
import { whatsapp } from '@/utilities/whatsapp'

type Data = { c: Contact; offers: Offers; groups: Group[]; vehicles: Vehicles }

const Missing: React.FC<{ children?: string }> = ({ children }) =>
  children ? (
    <p className="placeholder">
      <strong>De completat:</strong> <Md>{children}</Md>
    </p>
  ) : null

const Img: React.FC<{ photo: Photo }> = ({ photo: p }) => <img alt={p.alt} height={p.height} loading="lazy" src={p.url} width={p.width} />

const Ask: React.FC<{ o: Offer; c: Contact }> = ({ o, c }) => (
  <a className="ask" href={whatsapp(c.whatsapp, `Bună ziua, mă interesează din ofertă: ${o.name}, ${o.detail}. Este pe stoc și ce preț are?`)}>
    Cereți prețul<span className="sr"> pe WhatsApp pentru {o.name}</span>
  </a>
)

const Hours: React.FC<{ c: Contact }> = ({ c }) => (
  <>
    <dl className="hours">
      {c.hours.map((h) => (
        <div key={h.days}>
          <dt>{h.days}</dt>
          <dd>{h.time}</dd>
        </div>
      ))}
    </dl>
    <p className="muted">{c.hoursNote}</p>
  </>
)

const Render: React.FC<{ block: Block } & Data> = ({ block: b, c, offers, groups, vehicles }) => {
  switch (b.blockType) {
    case 'offers':
      return (
        <>
          <div className="intro">
            <h2>{b.title}</h2>
            <p>{joined(offers.read)}</p>
          </div>
          <ul className="offers">
            {offers.items.map((o) => (
              <li key={o.name}>
                <Img photo={o.photo} />
                <h3>{joined(o.name)}</h3>
                <p>{joined(o.detail)}</p>
                <Ask c={c} o={o} />
              </li>
            ))}
          </ul>
          <h3 className="more-title">Tot în ofertă</h3>
          <ul className="more">
            {offers.more.map((o) => (
              <li key={o.name}>
                <p>
                  <strong>{joined(o.name)}</strong>
                  <span>{joined(o.detail)}</span>
                </p>
                <Ask c={c} o={o} />
              </li>
            ))}
          </ul>
          <p className="muted">{offers.note}</p>
        </>
      )
    case 'vehicles':
      return (
        <>
          <h2>{b.title}</h2>
          <div className="vehicles">
            {vehicles.items.map((v) => (
              <section key={v.title}>
                <h3>{v.title}</h3>
                <div>
                  <p className="names">
                    {v.names.map((n, i) => (
                      <React.Fragment key={n}>
                        <span className={n.length > 24 ? 'long' : undefined}>
                          {n}
                          {i < v.names.length - 1 ? ',' : <span className="rest"> {v.after}</span>}
                        </span>{' '}
                      </React.Fragment>
                    ))}
                  </p>
                  {v.text && <p>{joined(v.text)}</p>}
                </div>
              </section>
            ))}
          </div>
        </>
      )
    case 'groups':
      return (
        <>
          <h2>{b.title}</h2>
          <ul className="groups">
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`/produse#${g.id}`}>{g.title}</a>
                <p>{g.parts.length > 1 ? g.parts.slice(0, 3).map((p, i) => (i ? p.name.charAt(0).toLowerCase() + p.name.slice(1) : p.name)).join(', ') : g.parts[0]!.brands}</p>
              </li>
            ))}
          </ul>
        </>
      )
    case 'catalog':
      return <Catalog groups={groups} number={c.whatsapp} phone={c.phones[0]!} />
    case 'contact':
      return (
        <>
          {b.title && <h2>{b.title}</h2>}
          <div className="places">
            <section>
              <h3>Telefon</h3>
              {c.phones.map((p) => (
                <p className="phone" key={p.href}>
                  <a href={p.href}>{p.label}</a>
                </p>
              ))}
              <p>
                <A href={`https://wa.me/${c.whatsapp}`}>WhatsApp la {c.phones[0]!.label}</A>
              </p>
              {c.emails.map((e) => (
                <p key={e}>
                  <a href={`mailto:${e}`}>{e}</a>
                </p>
              ))}
            </section>
            <section>
              <h3>Adresă</h3>
              <address>
                {c.address.map((l) => (
                  <span key={l}>{joined(l)}</span>
                ))}
              </address>
              <p>
                <A href={c.map}>Căutați adresa pe hartă</A>
              </p>
              {b.delivery && <p>{b.delivery}</p>}
            </section>
            <section>
              <h3>Program</h3>
              <Hours c={c} />
            </section>
          </div>
        </>
      )
    case 'message':
      return (
        <div className="split">
          <div>
            <h2>{b.title}</h2>
            <p>Scrieți ce vehicul aveți și ce piesă căutați. Dacă vă grăbiți, sunați la <a href={c.phones[0]!.href}>{c.phones[0]!.label}</a>.</p>
          </div>
          <Message email={c.emails[1]!} number={c.whatsapp} />
        </div>
      )
    case 'text':
      return (
        <div className={b.photo ? 'split with-photo' : 'split'}>
          <h2>{b.title}</h2>
          <div>
            <Paragraphs text={b.text} />
            <Missing>{b.missing}</Missing>
          </div>
          {b.photo && <Img photo={b.photo} />}
        </div>
      )
    case 'facts':
      return (
        <div className="split">
          <h2>{b.title}</h2>
          <div>
            <dl className="parts">
              {b.items.map((i) => (
                <div key={i.label}>
                  <dt>{i.label}</dt>
                  <dd>
                    <Md>{i.value}</Md>
                  </dd>
                </div>
              ))}
            </dl>
            <Missing>{b.missing}</Missing>
          </div>
        </div>
      )
    case 'placeholder':
      return <Missing>{b.text}</Missing>
  }
}

const IDS: Partial<Record<Block['blockType'], string>> = { offers: 'oferte', message: 'cerere' }

export const RenderBlocks: React.FC<{ blocks: Block[] }> = async ({ blocks }) => {
  const [c, offers, catalog, vehicles] = await Promise.all([
    getGlobal<Contact>('contact'),
    getGlobal<Offers>('offers'),
    getGlobal<{ groups: Group[] }>('catalog'),
    getGlobal<Vehicles>('vehicles'),
  ])
  return blocks.map((b, i) => (
    <div className={`band band-${b.blockType}`} id={IDS[b.blockType]} key={i}>
      <div className="wrap">
        <Render block={b} c={c} groups={catalog.groups} offers={offers} vehicles={vehicles} />
      </div>
    </div>
  ))
}
