import React from 'react'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** Phones and e-mail by department, as on the company's contact page. */
export async function Departments(section: SectionProps) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <div className="columns departments">
        {[c.sales, c.office].map((d) => (
          <div key={d.label}>
            <h2>{d.label}</h2>
            {d.phones.map((p) => (
              <p key={p.href}>
                <a href={p.href}>{p.label}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${d.email}`}>{d.email}</a>
            </p>
          </div>
        ))}
        <div>
          <h2>WhatsApp</h2>
          <p>
            <a href={c.whatsapp.href}>{c.whatsapp.label}</a>
          </p>
        </div>
      </div>
    </Section>
  )
}
