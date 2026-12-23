/* eslint-disable @next/next/no-img-element */
import React from 'react'
import { getContact, shown } from '@/data/site'
import type { Page, Text } from '@/types'
import { Out } from './Out'
import { Ring } from './Ring'

const RINGS = [
  ['#00923f', 0],
  ['#ffe800', 120],
  ['#dd4a32', 240],
] as const

const Paragraphs: React.FC<{ text: string[] }> = ({ text }) => text.map((t) => <p key={t}>{t}</p>)

const Column: React.FC<{ part: Text }> = ({ part }) => (
  <section id={part.id}>
    <h2>{part.title}</h2>
    <Paragraphs text={part.text} />
  </section>
)

export async function HomePage({ page }: { page: Page }) {
  const c = await getContact()
  const { hero, products, contact } = page
  const l = contact.labels
  return (
    <>
      <div className="hero">
        <div className="hero-text">
          <h1>{hero.title}</h1>
          <p className="lead">{hero.lead}</p>
          <p className="actions">
            <a className="btn" href={c.mobile.href}>
              {page.call}: {shown(c.mobile, page)}
            </a>
            <a className="btn btn-line" href={page.offer.href}>
              {page.offer.label}
            </a>
          </p>
        </div>
        <img
          alt={hero.alt}
          className="hero-photo"
          height={hero.image.height}
          sizes="(min-width: 60rem) 70rem, 170vw"
          src={hero.image.url}
          srcSet={`${hero.image.small} 844w, ${hero.image.url} 1688w`}
          width={hero.image.width}
        />
      </div>

      <section className="band wrap" id={products.id}>
        <div className="split">
          <h2>{products.title}</h2>
          <div>
            <Paragraphs text={products.text} />
          </div>
        </div>
        <ul className="goods">
          {products.items.map((item, i) => (
            <li key={item}>
              <Ring colour={RINGS[i]![0]} turn={RINGS[i]![1]} />
              <h3>{item}</h3>
            </li>
          ))}
        </ul>
        <div className="goods-end">
          <p className="note">{products.note}</p>
          <img alt={products.alt} className="strip" height={products.image.height} loading="lazy" src={products.image.url} width={products.image.width} />
        </div>
      </section>

      <div className="band pale">
        <div className="wrap columns">
          <Column part={page.supply} />
          <Column part={page.trade} />
        </div>
      </div>

      <section className="band contact" id={contact.id}>
        <div className="wrap contact-grid">
          <div>
            <h2>{contact.title}</h2>
            <p className="lead">{contact.lead}</p>
            <p className="actions">
              <a className="btn" href={page.offer.href}>
                {page.offer.label}
              </a>
            </p>
            <p className="form-link">
              <Out href={page.official} note={page.ui.external}>
                {contact.form}
              </Out>
            </p>
          </div>
          <dl className="numbers">
            {(['mobile', 'phone'] as const).map((k) => (
              <div className="main-number" key={k}>
                <dt>{l[k]}</dt>
                <dd>
                  <a href={c[k].href}>{shown(c[k], page)}</a>
                </dd>
              </div>
            ))}
            <div className="wide">
              <dt>{l.email}</dt>
              <dd>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </dd>
            </div>
            {(['fax', 'faxToMail'] as const).map((k) => (
              <div key={k}>
                <dt>{l[k]}</dt>
                <dd>{shown(c[k], page)}</dd>
              </div>
            ))}
            <div className="wide">
              <dt>{l.place}</dt>
              <dd>{contact.place}</dd>
              <dd className="small">
                <Out href={c.map} note={page.ui.external}>
                  {contact.map}
                </Out>
              </dd>
            </div>
            <div className="wide missing">
              <dt>{contact.missing.title}</dt>
              <dd>{contact.missing.text}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  )
}
