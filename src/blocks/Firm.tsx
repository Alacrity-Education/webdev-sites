import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { getFirm, getPage } from '@/data/site'
import { T } from '@/i18n'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** `full` adds the fax and the registration numbers, for the contact page. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const firm = await getFirm()
  const { lang } = section
  const t = T[lang]
  return (
    <Section {...section}>
      <dl className="facts">
        <div>
          <dt>{t.phone}</dt>
          <dd>
            <a className="nowrap big" href={tel(firm.phone)}>
              {firm.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>{t.email}</dt>
          <dd>
            <a href={`mailto:${firm.email}`}>{firm.email}</a>
          </dd>
        </div>
        <div>
          <dt>{t.address}</dt>
          <dd>
            <address>{joined(firm.address[lang])}</address>
            <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(firm.mapQuery)}`} lang={lang}>
              {t.map}
            </A>
          </dd>
        </div>
        {full &&
          ([
            [t.fax, firm.fax],
            [t.legal, firm.legal],
            [t.taxId, firm.taxId],
            [t.register, firm.register],
          ] as const).map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="nowrap">{value}</dd>
            </div>
          ))}
        {full && (
          <div>
            <dt>{t.social}</dt>
            <dd className="inline">
              {firm.social.map((s) => (
                <A href={s.href} key={s.href} lang={lang}>
                  {s.label}
                </A>
              ))}
            </dd>
          </div>
        )}
      </dl>
    </Section>
  )
}

/** The dark band before the footer: phone, e-mail and address, with the offer e-mail of the contact page. */
export const Band: React.FC<SectionProps> = async ({ lang, title }) => {
  const [firm, contact] = await Promise.all([getFirm(), getPage(lang, 'contact')])
  return (
    <section className="cta-band">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>
            <a className="nowrap" href={tel(firm.phone)}>
              {firm.phone}
            </a>
            <a href={`mailto:${firm.email}`}>{firm.email}</a>
          </p>
          <address>{joined(firm.address[lang])}</address>
        </div>
        <Buttons actions={[{ label: T[lang].offer, href: contact!.hero.actions![0]!.href }]} lang={lang} />
      </div>
    </section>
  )
}
