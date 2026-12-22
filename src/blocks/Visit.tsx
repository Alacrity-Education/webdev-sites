import React from 'react'
import { A } from '@/components/Md'
import { getLab } from '@/data/site'
import { weekInShort } from '@/hours/dates'
import type { Lab } from '@/types'
import { tel } from '@/utilities/phone'

export const Address: React.FC<{ lab: Lab }> = ({ lab }) =>
  lab.address.map((l) => (
    <span className="line" key={l}>
      {l}
    </span>
  ))

export const Phones: React.FC<{ lab: Lab }> = ({ lab }) =>
  lab.contact.phones.map((n) => (
    <a className="phone" href={tel(n)} key={n}>
      {n}
    </a>
  ))

export const directions = (lab: Lab) => `https://www.google.com/maps/dir/?api=1&destination=${lab.lat},${lab.lng}`

/** Front page, right under the first screen: when, which number, where. */
export const Visit: React.FC<{ note: string; more: { label: string; href: string } }> = async ({ note, more }) => {
  const lab = await getLab()
  return (
    <section aria-label="Program, telefon și adresă" className="visit">
      <dl className="wrap">
        <div>
          <dt>Program</dt>
          <dd>
            <strong className="line">{weekInShort(lab.hours, lab.unknown).replace(/(\d)–/g, '$1\u2060–\u2060')}</strong>
            {note} <A href={more.href}>{more.label}</A>
          </dd>
        </div>
        <div>
          <dt>Telefon</dt>
          <dd className="visit-phones">
            <Phones lab={lab} />
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            <Address lab={lab} />
            <A href={directions(lab)}>Traseu</A>
          </dd>
        </div>
      </dl>
    </section>
  )
}
