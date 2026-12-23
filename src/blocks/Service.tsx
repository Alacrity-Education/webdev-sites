import React from 'react'
import { PhoneKey } from '@/components/ShopPhones'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** Phones of the service department; with `email`, also the company's address and the one for job applications. */
export async function Service({ email, ...section }: SectionProps & { email?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <div className="columns">
        <div>
          <h2>{c.service.title}</h2>
          <div className="keys">
            {c.service.phones.map((p) => (
              <PhoneKey href={p.href} key={p.href} label={p.label} />
            ))}
          </div>
        </div>
        {email && (
          <div>
            <h2>E-mail</h2>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <h3>Cariere</h3>
            <p>
              Trimiteți CV-ul la <a href={`mailto:${c.careers}`}>{c.careers}</a>.
            </p>
          </div>
        )}
      </div>
    </Section>
  )
}
