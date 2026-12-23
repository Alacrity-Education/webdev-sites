import React from 'react'
import { A } from '@/components/Md'
import { getClinic } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

export const Address: React.FC<{ lines: string[] }> = ({ lines }) =>
  lines.map((l) => (
    <span className="line" key={l}>
      {l}
    </span>
  ))
export const Phone: React.FC<{ children: string }> = ({ children }) => (
  <a className="phone" href={tel(children)}>
    {children}
  </a>
)

/** Phone, mobile, e-mail, address. `departments` adds the other numbers of the clinic. */
export const Contact: React.FC<SectionProps & { departments?: boolean }> = async ({ departments, ...section }) => {
  const c = await getClinic()
  return (
    <Section {...section}>
      <dl className="reach">
        <div>
          <dt>Telefon și fax</dt>
          <dd className="big">
            <Phone>{c.contact.phone}</Phone>
          </dd>
        </div>
        <div>
          <dt>Mobil</dt>
          <dd className="big">
            <Phone>{c.contact.mobile}</Phone>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a className="phone" href={`mailto:${c.contact.email}`}>
              {c.contact.email}
            </a>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            <Address lines={c.address} />
            <A href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(c.address.join(', '))}`}>Traseu pe hartă</A>
          </dd>
        </div>
      </dl>
      {departments && (
        <dl className="facts after">
          {c.departments.map((d) => (
            <div key={d.name}>
              <dt>{d.name}</dt>
              <dd>
                {d.note}
                {d.phones.map((p) => (
                  <Phone key={p}>{p}</Phone>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </Section>
  )
}
