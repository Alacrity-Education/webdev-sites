import React from 'react'
import { A } from '@/components/Md'
import { getCompany } from '@/data/site'
import { t } from '@/strings'
import { tel } from '@/utilities/siteMetadata'
import { Section, type SectionProps } from './Section'

export const Contact = async ({ form, formNote, ...section }: SectionProps & { form: { label: string; href: string }; formNote: string }) => {
  const { lang } = section
  const s = t(lang)
  const c = await getCompany()
  return (
    <Section {...section}>
      <div className="split split-top">
        <div className="stack">
          <p>
            <strong>{s.phone}</strong>
            <a className="big-link" href={tel(c.phone)}>
              {c.phone}
            </a>
          </p>
          <p>
            <strong>{s.email}</strong>
            <a className="big-link" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </p>
          <p>{formNote}</p>
          <p>
            <A href={form.href} lang={lang}>
              {form.label}
            </A>
          </p>
        </div>
        <div className="stack">
          <h2>{c.name[lang]}</h2>
          <address>
            {c.address[lang].map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <p>
            <A href="https://www.openstreetmap.org/way/210083542" lang={lang}>
              {s.map}
            </A>
          </p>
          <dl className="facts">
            {c.facts[lang].map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
