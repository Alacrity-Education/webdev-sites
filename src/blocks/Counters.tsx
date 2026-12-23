import React from 'react'
import { A, Md } from '@/components/Md'
import { getCounters, getFirm } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

/** One row for each counter: where, what, when, phone. */
export const Counters: React.FC<SectionProps> = async (props) => {
  const { note, items } = await getCounters()
  const H = props.title ? 'h3' : 'h2'
  return (
    <Section {...props} wide>
      <p className="note">{note}</p>
      <ul className="counters">
        {items.map((c) => (
          <li id={c.id} key={c.id}>
            <div>
              <H>
                <Md>{c.name}</Md>
              </H>
              <p>
                <Md>{c.place}</Md>
              </p>
              <p>
                <A href={c.map.href}>{c.map.label}</A>
              </p>
            </div>
            <ul>
              {c.services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <dl>
              {c.hours.map(([days, time]) => (
                <div key={days}>
                  <dt>{days}</dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
            <ul>
              {c.phones.map((p) => (
                <li key={p}>
                  <a className="phone" href={tel(p)}>
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export const Reach: React.FC<SectionProps> = async (props) => {
  const { email, phone } = await getFirm()
  return (
    <Section {...props}>
      <dl className="facts">
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        </div>
        <div>
          <dt>Telefon comun</dt>
          <dd>
            <a className="phone" href={tel(phone)}>
              {phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>Formular</dt>
          <dd>
            <A href="https://www.tresor-exchange.ro/exchange/contact/">Formular de contact</A>
          </dd>
        </div>
        <div>
          <dt>Facebook</dt>
          <dd>
            <A href="https://www.facebook.com/tresoraradamanet/">tresoraradamanet</A>
          </dd>
        </div>
      </dl>
    </Section>
  )
}
