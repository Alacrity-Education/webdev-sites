import React from 'react'
import { A } from '@/components/Md'
import { getContact } from '@/data/site'
import { T } from '@/i18n'
import { Section, type SectionProps } from './Section'

/** The company's name, phones, e-mail and address. */
export async function ContactBlock(props: SectionProps) {
  const [c, t] = [await getContact(), T[props.lang]]
  const [phone, ...mobiles] = c.phones
  return (
    <Section {...props}>
      <dl className="facts facts-big">
        <div>
          <dt>{t.phone}</dt>
          <dd>
            <a href={phone!.href}>{phone!.label}</a>
          </dd>
        </div>
        <div>
          <dt>{t.mobile}</dt>
          <dd>
            {mobiles.map((m) => (
              <a className="line" href={m.href} key={m.href}>
                {m.label}
              </a>
            ))}
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </dd>
        </div>
        <div>
          <dt>{t.address}</dt>
          <dd>
            <span className="line">{c.name}</span>
            {c.address[props.lang].map((l) => (
              <span className="line" key={l}>
                {l}
              </span>
            ))}
            <span className="line small">
              <A href={c.mapLink} lang={props.lang}>
                {t.map}
              </A>
            </span>
          </dd>
        </div>
      </dl>
      <p className="dated">{t.dated}</p>
    </Section>
  )
}
