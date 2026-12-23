import React from 'react'
import { A, joined, mailto } from '@/components/ui'
import { getContact } from '@/data/site'
import { type Lang, UI } from '@/i18n'
import type { Block } from '@/types'

type Props = { block: Extract<Block, { blockType: 'contact' }>; lang: Lang }

/** Address, phones and e-mail beside a street map drawn from OpenStreetMap data. */
export const ContactBlock = async ({ block, lang }: Props) => {
  const c = await getContact()
  const t = UI[lang]
  return (
    <section className="band" id="contact">
      <div className="wrap contact">
        <div className="stack">
          <h2>{block.title}</h2>
          {block.text && <p>{joined(block.text)}</p>}
          <dl className="contact-list">
            <div>
              <dt>{t.phone}</dt>
              <dd className="phones">{c.phones.map((p) => <a href={p.href} key={p.href}>{lang === 'ro' ? p.label : p.intl}</a>)}</dd>
            </div>
            <div>
              <dt>{t.email}</dt>
              <dd><a href={mailto(c.email, block.mail)}>{c.email}</a></dd>
            </div>
            <div>
              <dt>{t.address}</dt>
              <dd>{joined(c.address)}, {c.county[lang]}</dd>
            </div>
            <div>
              <dt>{t.hours}</dt>
              <dd>{joined(t.hoursText)}</dd>
            </div>
            <div>
              <dt>Facebook</dt>
              <dd><A href={c.facebook} lang={lang}>{block.facebook}</A></dd>
            </div>
          </dl>
        </div>
        <figure>
          <div className="map">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={block.mapNote} height={873} loading="lazy" src="/harta-rasnov.svg" width={1000} />
            {c.labels.map((l) => (
              <span aria-hidden="true" className="map-label" key={l.text.ro} style={{ left: `${l.x}%`, top: `${l.y}%`, rotate: l.turn ? `${l.turn}deg` : undefined }}>
                {l.text[lang]}
              </span>
            ))}
            <span aria-hidden="true" className="pin" style={{ left: `${c.pin.x}%`, top: `${c.pin.y}%` }}>
              <span>Motoland</span>
            </span>
          </div>
          <figcaption>
            {joined(block.mapNote)} <A href={c.map} lang={lang}>{block.mapLink}</A>.{' '}
            <span className="credit">© <A href="https://www.openstreetmap.org/copyright" lang={lang}>OpenStreetMap</A></span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
