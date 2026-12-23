import React from 'react'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { CertificateYear } from '@/types'
import { Section, type SectionProps } from './Section'

/** External quality control by year; each line opens the certificate on the laboratory's website. */
export const Certificates: React.FC<SectionProps> = async (section) => {
  const { years } = await getGlobal<{ years: CertificateYear[] }>('certificates')
  return (
    <Section {...section}>
      <dl className="facts">
        {years.map((y) => (
          <div key={y.year}>
            <dt>{y.year}</dt>
            <dd>
              <ul className="lines">
                {y.items.map((c) => (
                  <li key={c.href}>
                    <A href={c.href}>{c.label}</A>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
