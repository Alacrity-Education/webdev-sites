import React from 'react'
import { Icon } from '@/components/Icon'
import { A, Md, joined } from '@/components/Md'
import { getFirm, getServices } from '@/data/site'
import type { Media } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

const Checks: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="checks">
    {items.map((i) => (
      <li key={i}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)

/** Named groups of permits: the name on the left, the list on the right. */
export const Groups: React.FC<SectionProps & { groups: { label: string; items: string[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="groups">
      {groups.map((g) => (
        <section key={g.label}>
          <h2>{joined(g.label)}</h2>
          <Checks items={g.items} />
        </section>
      ))}
    </div>
  </Section>
)

/** Two services side by side, each with the start of its list. */
export const Pair: React.FC<SectionProps & { items: { label: string; href: string; link: string; text: string; items: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="pair">
      {items.map((p) => (
        <div key={p.label}>
          <h3>{p.label}</h3>
          <p>{joined(p.text)}</p>
          <Checks items={p.items} />
          <p>
            <A href={p.href}>{p.link}</A>
          </p>
        </div>
      ))}
    </div>
  </Section>
)

/** All seven services. Those without a page of their own open an e-mail with the service in the subject. */
export const Services: React.FC<SectionProps> = async (section) => {
  const [services, { email }] = await Promise.all([getServices(), getFirm()])
  return (
    <Section {...section}>
      <ul className="services">
        {services.map((s) => (
          <li id={s.id} key={s.id}>
            <span className="hex">
              <Icon name={s.icon} />
            </span>
            <div>
              <h2>{joined(s.title)}</h2>
              {s.text && <p>{joined(s.text)}</p>}
            </div>
            {s.href ? (
              <A className="btn" href={s.href}>
                Vedeți lista<span className="sr"> pentru {s.title}</span>
              </A>
            ) : (
              <A className="btn btn-line" href={`mailto:${email}?subject=${encodeURIComponent(s.title)}`}>
                Întrebați prin e-mail<span className="sr"> despre {s.title}</span>
              </A>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}

type Fact = { label: string; value: string }

const Facts: React.FC<{ facts: [string, React.ReactNode][] }> = ({ facts }) => (
  <dl className="facts">
    {facts.map(([name, value]) => (
      <div key={name}>
        <dt>{name}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
)

export const About: React.FC<SectionProps & { photo: Media; facts: Fact[] }> = ({ photo, facts, title, text, ...section }) => (
  <Section {...section}>
    <div className="about">
      <img alt={photo.alt} height={photo.height} loading="lazy" src={photo.url} width={photo.width} />
      <div className="flow">
        <h2>{title}</h2>
        {text?.map((t) => (
          <p className="prose-width" key={t}>
            <Md>{t}</Md>
          </p>
        ))}
        <Facts facts={facts.map((f) => [f.label, <Md key="v">{f.value}</Md>])} />
      </div>
    </div>
  </Section>
)

/** The authorities the firm links to. One without an address is only named. */
export const Links: React.FC<SectionProps & { items: { label: string; href?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {items.map(({ label, href }) => (
        <li key={label}>{href ? <A href={href}>{label}</A> : <span>{label}</span>}</li>
      ))}
    </ul>
  </Section>
)

/** `full`, on the contact page: also the name and an e-mail with the fields to fill in. */
export const Contact: React.FC<SectionProps & { full?: boolean }> = async ({ full, ...section }) => {
  const { address, email, legal, phone } = await getFirm()
  const facts: [string, React.ReactNode][] = [
    [
      'Telefon',
      <a className="big" href={tel(phone)} key="t">
        {phone}
      </a>,
    ],
    [
      'E-mail',
      <a className="big" href={`mailto:${email}`} key="e">
        {email}
      </a>,
    ],
    [
      'Adresă',
      <React.Fragment key="a">
        <address>
          <Md>{address.street}</Md>, <Md>{address.town}</Md>
        </address>
        <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address.street}, ${address.town}`)}`}>Căutați adresa pe hartă</A>
      </React.Fragment>,
    ],
  ]
  if (full) facts.unshift(['Firma', legal])
  const body = encodeURIComponent('Nume:\r\nTelefon:\r\nMesaj:\r\n')
  return (
    <Section {...section}>
      <Facts facts={facts} />
      {full && (
        <div className="stack">
          <p className="prose-width">Butonul deschide un e-mail nou, cu locuri pentru nume, telefon și mesaj.</p>
          <p className="actions">
            <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent('Mesaj pentru Rom Consult LTD')}&body=${body}`}>
              Scrieți un mesaj
            </a>
          </p>
        </div>
      )}
    </Section>
  )
}
