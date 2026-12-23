import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact, getFooter } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Address, phones and e-mail as rows. */
export const ContactBlock: React.FC<SectionProps> = async (section) => {
  const { lang } = section
  const [c, f] = await Promise.all([getContact(), getFooter(lang)])
  const ro = lang === 'ro'
  return (
    <Section {...section}>
      <dl className="facts">
        {c.phones.map((p) => (
          <div key={p.href}>
            <dt>{p.label[lang]}</dt>
            <dd>
              <a href={p.href}>{p.text[lang]}</a>
            </dd>
          </div>
        ))}
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>{ro ? 'Adresă' : 'Address'}</dt>
          <dd>{joined(c.address)}</dd>
          <dd>
            <A href={c.map} lang={lang}>
              {f.map}
            </A>
          </dd>
        </div>
      </dl>
    </Section>
  )
}
