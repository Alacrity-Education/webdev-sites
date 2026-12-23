import React from 'react'
import { A } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getFirm } from '@/data/site'
import { T } from '@/i18n'
import { Section, type SectionProps } from './Section'

/** `full` adds every phone number and the fax, for the contact page. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const { lang } = section
  const { address, email, fax, mapQuery } = await getFirm()
  const t = T[lang]
  const facts: [string, React.ReactNode][] = [
    [t.phone, <Phones key="t" lang={lang} short={!full} />],
    ...(full ? [[t.fax, lang === 'en' ? fax.replace(/^0/, '+40 ') : fax] as [string, string]] : []),
    [
      t.email,
      <a href={`mailto:${email}`} key="e">
        {email}
      </a>,
    ],
    [
      t.address,
      <React.Fragment key="a">
        <address>
          {address[lang].street}, {address[lang].town}
        </address>
        <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`} lang={lang}>
          {t.map}
        </A>
      </React.Fragment>,
    ],
  ]
  return (
    <Section {...section}>
      <dl className="facts">
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
