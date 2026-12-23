import Link from 'next/link'
import React from 'react'
import { A, joined } from '@/components/Md'
import { Teeth } from '@/components/Teeth'
import { getClinic } from '@/data/site'
import type { Scene } from '@/types'
import { tel } from '@/utilities/phone'
import { Section } from './Section'

/** The clinic's three specialties, in the order of its own menu. */
export const Specialties: React.FC<{ title: string; items: { label: string; href: string; text: string; scene: Scene }[] }> = ({ title, items }) => (
  <Section title={title} wide>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <Link className="card" href={i.href}>
            <Teeth scene={i.scene} />
            <span className="card-title">{i.label}</span>
            <span>{joined(i.text)}</span>
          </Link>
        </li>
      ))}
    </ul>
  </Section>
)

/** Phone and address, at the end of every page except the contact page. */
export const Reach: React.FC<{ title: string }> = async ({ title }) => {
  const { address, phone, note } = await getClinic()
  return (
    <section className="band pale">
      <div className="wrap reach">
        <h2>{title}</h2>
        <div className="stack">
          <a className="big-phone" href={tel(phone)}>
            {phone}
          </a>
          <p>{joined(note)}</p>
        </div>
        <div className="stack">
          <address>
            {address.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <p>
            <A href={address.map}>Căutați adresa pe hartă</A>
          </p>
        </div>
      </div>
    </section>
  )
}

export const Contact: React.FC<{ missing: string }> = async ({ missing }) => {
  const { address, fax, legal, official, phone } = await getClinic()
  return (
    <Section missing={missing} source={`Sursa: [${official.label}](${official.url}).`}>
      <dl className="facts">
        <div>
          <dt>Telefon</dt>
          <dd>
            <a className="big-phone" href={tel(phone)}>
              {phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            <address>
              {address.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <A href={address.map}>Căutați adresa pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Fax</dt>
          <dd className="nowrap">{fax}</dd>
        </div>
        <div>
          <dt>Firma</dt>
          <dd>{legal}</dd>
        </div>
      </dl>
    </Section>
  )
}
