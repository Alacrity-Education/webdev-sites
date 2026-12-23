import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getShop } from '@/data/site'
import type { Photo } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

export const Address: React.FC<{ lines: string[] }> = ({ lines }) => (
  <address>
    {lines.map((l) => (
      <span className="line" key={l}>
        {l.replace(/(nr\.|ap\.|21) /g, '$1 ')}
      </span>
    ))}
  </address>
)

/** No hours are published, so visitors are asked to phone first. */
export const Contact: React.FC<SectionProps & { photo: Photo; short?: boolean }> = async ({ photo, short, title, ...section }) => {
  const { contact, address, legal, facebook } = await getShop()
  return (
    <Section {...section}>
      <div className="split">
        <div className="stack">
          {title && <h2>{title}</h2>}
          <dl className="facts">
            <div>
              <dt>Telefon</dt>
              <dd>
                <a className="big" href={tel(contact.phone)}>
                  {contact.phone}
                </a>
                <a className="big" href={tel(contact.landline)}>
                  {contact.landline}
                </a>
              </dd>
            </div>
            <div>
              <dt>Adresă</dt>
              <dd>
                <Address lines={address.lines} />
                <p>{address.hint}</p>
                <A href={address.map}>Deschide harta</A>
              </dd>
            </div>
            <div>
              <dt>Program</dt>
              <dd>Telefonați înainte de a veni.</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            {!short && (
              <>
                <div>
                  <dt>Facebook</dt>
                  <dd>
                    <A href={facebook}>Optim Optic pe Facebook</A>
                  </dd>
                </div>
                <div>
                  <dt>Firma</dt>
                  <dd>{legal}</dd>
                </div>
              </>
            )}
          </dl>
        </div>
        <Picture photo={photo} sizes="(min-width: 56rem) 38rem, 92vw" />
      </div>
    </Section>
  )
}
