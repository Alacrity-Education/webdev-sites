import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'
import { Section, type SectionProps } from './Section'

/** Name, street and e-mail of the firm. */
export const Address: React.FC<SectionProps> = async (section) => {
  const c = await getGlobal<Company>('company')
  return (
    <Section {...section}>
      <dl className="specs address">
        <div>
          <dt>Firma</dt>
          <dd>{c.legalName}</dd>
        </div>
        <div>
          <dt>Adresa</dt>
          <dd>
            {joined(c.address)}
            <br />
            <A href={c.map}>Căutați adresa pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>{joined('E-mail')}</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
      </dl>
    </Section>
  )
}
