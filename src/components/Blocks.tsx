import type React from 'react'

import { company } from '@/data'
import type { Block, Media } from '@/lib/types'
import { Plate, StreetMap } from './Drawings'
import { Actions, Inline, joined, SmartLink } from './Text'

const Photo = ({ media, eager }: { media: Media; eager?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element -- static export, already at its final size
  <img src={media.url} alt={media.alt} width={media.width} height={media.height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
)
const Phones = () => (
  <>
    {company.mobiles.map((p) => <li key={p.href}><a href={p.href}>{joined(p.label)}</a></li>)}
  </>
)
const Mail = () => <a href={`mailto:${company.email}`}>{company.email}</a>
const Address = () => <address>{company.address.map((l) => <span key={l}>{joined(l)}</span>)}</address>
const Missing = ({ children }: { children: React.ReactNode }) => <div className="missing">{children}</div>

const One = ({ b }: { b: Block }) => {
  switch (b.blockType) {
    case 'hero':
      return (
        <section className="hero">
          <div className="wrap hero-row">
            <div className="hero-text">
              <h1>{b.title}</h1>
              <p>{b.lead}</p>
              <Actions links={b.actions} />
            </div>
            {/* The logo's M, with the company's own stone in the four grey squares. */}
            <div className="em">
              {b.tiles.map((t) => <Photo key={t.id} media={t} eager />)}
              <span /><span />
            </div>
          </div>
        </section>
      )
    case 'reach':
      return (
        <section className="reach" aria-label="Contact">
          <div className="wrap reach-row">
            <div><h2>Sunați</h2><ul><Phones /></ul></div>
            <div><h2>Scrieți</h2><p><Mail /></p></div>
            <div><h2>Veniți la atelier</h2><Address /></div>
            <div><h2>Program</h2><p>{joined(company.hours)}<br /><small>{company.hoursNote}</small></p></div>
          </div>
        </section>
      )
    case 'services':
      return (
        <section className="section">
          <div className="wrap">
            <h2>{b.title}</h2>
            <ul className="services">
              {b.items.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <SmartLink href={s.link.href}>{s.link.label}</SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )
    case 'plate':
      return (
        <section className="section pale">
          <div className="wrap two">
            <div>
              <h2>{joined(b.title)}</h2>
              <p>{b.text}</p>
              <dl className="facts">{b.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{joined(v)}</dd></div>)}</dl>
              {b.action && <p><SmartLink href={b.action.href}>{b.action.label}</SmartLink></p>}
            </div>
            <Plate />
          </div>
        </section>
      )
    case 'albums':
      return (
        <section className="section">
          <div className="wrap">
            <h2>{b.title}</h2>
            <p>{b.text}</p>
            <ul className="albums">
              {b.items.map((a) => (
                <li key={a.href}>
                  <h3><SmartLink href={a.href}>{a.title}</SmartLink></h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )
    case 'place':
      return (
        <section className="section pale">
          <div className="wrap two">
            <div>
              <h2>{b.title}</h2>
              <Address />
              <p>Lângă sensul giratoriu cu Strada Craiovei (DN65).</p>
              <p>GPS: <span className="nowrap">{company.gps}</span></p>
              <p className="actions"><SmartLink href={company.directions} className="button">Traseu pe Google Maps</SmartLink></p>
            </div>
            <figure>
              <StreetMap />
              <figcaption>Schiță orientativă. Date hartă: © contribuitorii OpenStreetMap</figcaption>
            </figure>
          </div>
        </section>
      )
    case 'head':
      return <div className="head"><div className="wrap"><h1>{b.title}</h1><p className="lead">{b.lead}</p></div></div>
    case 'side':
      return (
        <section className="section">
          <div className="wrap side">
            {b.lists.map((l) => (
              <div key={l.title}>
                <h2>{l.title}</h2>
                <ul className="ticks">{l.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
            <Photo media={b.image} eager />
          </div>
        </section>
      )
    case 'photos':
      return (
        <section className="section tight">
          <ul className="wrap photos">
            {b.images.map((m) => <li key={m.id}><Photo media={m} eager /></li>)}
            {b.title && <li><h2>{b.title}</h2><p><Inline text={b.text!} /></p></li>}
          </ul>
        </section>
      )
    case 'text':
      return (
        <section className="section tight">
          <div className="wrap">
            <h2>{b.title}</h2>
            {b.text.map((t) => <p key={t}><Inline text={t} /></p>)}
          </div>
        </section>
      )
    case 'ask':
      return (
        <section className="section ask">
          <div className="wrap">
            <h2>{b.title}</h2>
            <p>{joined(b.text)}</p>
            <Actions links={[{ label: `Sunați: ${company.mobiles[0]!.label}`, href: company.mobiles[0]!.href }, { label: 'Scrieți un e-mail', href: `mailto:${company.email}` }]} />
            {b.album && <p><SmartLink href={b.album.href}>{b.album.label}</SmartLink></p>}
          </div>
        </section>
      )
    case 'tour':
      return (
        <section className="section pale" id={b.id}>
          <div className="wrap tour">
            <Photo media={b.image} />
            <div>
              <h2>{b.title}</h2>
              <p>{joined(b.text)}</p>
              <p><SmartLink href={b.action.href}>{b.action.label}</SmartLink></p>
              <Missing><p><strong>De completat:</strong> {b.missing}</p></Missing>
            </div>
          </div>
        </section>
      )
    case 'details':
      return (
        <section className="section">
          <div className="wrap details">
            <div><h2>Telefon mobil</h2><ul className="big"><Phones /></ul></div>
            <div>
              <h2>Telefon și fax</h2><p className="big"><a href={company.landline.href}>{joined(company.landline.label)}</a></p>
              <h2 className="gap">E-mail</h2><p><Mail /></p>
            </div>
            <div><h2>Program</h2><p>{joined(company.hours)}</p><p>{company.hoursNote}</p></div>
          </div>
        </section>
      )
    case 'missing':
      return (
        <section className="section">
          <div className="wrap">
            <Missing><h2>{b.title}</h2><ul className="ticks">{b.items.map((i) => <li key={i}>{i}</li>)}</ul></Missing>
          </div>
        </section>
      )
  }
}

export const Blocks = ({ layout }: { layout: Block[] }) => layout.map((b, i) => <One key={i} b={b} />)
