import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Address, MAP } from '@/components/Place'
import { getClinic } from '@/data/site'
import type { Media } from '@/types'
import { tel } from '@/utilities/phone'
import { Missing, Section, type SectionProps } from './Section'

const Landmarks = () => (
  <ul className="dots">
    <li>vizavi de Spitalul Witting</li>
    <li>la aproximativ 500&nbsp;m de Gara de Nord și de bulevardul Dinicu Golescu</li>
    <li>la aproximativ 50&nbsp;m de Calea Plevnei; reper: clădirea Consiliului Superior al Magistraturii</li>
  </ul>
)

/** Phone, e-mail, address and landmarks beside the photo of the building. */
export const Contact = async ({ image, missing, ...section }: SectionProps & { image: Media; missing?: string }) => {
  const { contact, address, fullName } = await getClinic()
  return (
    <Section {...section}>
      <div className="split">
        <div className="stack">
          <dl className="facts">
            <div>
              <dt>Telefon / fax</dt>
              <dd>
                <a className="big" href={tel(contact.phone)}>
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>Adresă</dt>
              <dd>
                {fullName}
                <Address address={address} />
                <A href={MAP}>Căutați adresa pe hartă</A>
              </dd>
            </div>
            <div>
              <dt>Repere</dt>
              <dd>
                <Landmarks />
              </dd>
            </div>
            <div>
              <dt>Program</dt>
              <dd>
                <A href="/programari#program">Programul medicilor și al recoltărilor</A>. Sunați înainte de a veni.
              </dd>
            </div>
          </dl>
          {missing && <Missing>{missing}</Missing>}
        </div>
        <Picture className="photo" media={image} />
      </div>
    </Section>
  )
}

/** Front page: where the clinic is. */
export const Place = async ({ image, title, ...section }: SectionProps & { image: Media }) => {
  const { contact, address } = await getClinic()
  return (
    <Section {...section}>
      <div className="split">
        <div className="stack">
          <h2>{title}</h2>
          <div className="big-address">
            <Address address={address} />
          </div>
          <Landmarks />
          <p>
            <a href={tel(contact.phone)}>{contact.phone}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p className="actions">
            <A className="btn btn-line" href="/contact">
              Transport și hartă
            </A>
          </p>
        </div>
        <Picture className="photo" media={image} />
      </div>
    </Section>
  )
}
