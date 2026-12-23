import React from 'react'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** Phones, e-mail and address. `full` adds the contact person, the company data and the firm's own form. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const c = await getGlobal<Company>('company')
  return (
    <Section {...section}>
      <dl className="contact">
        <div>
          <dt>Mobil</dt>
          <dd className="big">
            <a href={tel(c.mobile)}>{c.mobile}</a>
          </dd>
          {full && <dd>Persoana de contact: {c.person}</dd>}
        </div>
        <div>
          <dt>Telefon și fax</dt>
          <dd className="big">
            <a href={tel(c.phone)}>{c.phone}</a>
          </dd>
        </div>
        <div>
          <dt>{'E-\u2060mail'}</dt>
          <dd className="big">
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
          {full && (
            <dd>
              sau <A href={c.form}>formularul firmei</A>
            </dd>
          )}
        </div>
        <div>
          <dt>Adresa</dt>
          <dd>
            {c.address}
            <br />
            {c.town}
          </dd>
          {full && (
            <dd>
              <A href={c.map}>Căutați adresa pe hartă</A>
            </dd>
          )}
        </div>
        {full && (
          <div>
            <dt>Date de firmă</dt>
            <dd>{c.legalName}</dd>
            <dd>CUI: {c.cui}</dd>
            <dd>Reg. Com.: {c.register}</dd>
          </div>
        )}
      </dl>
    </Section>
  )
}
