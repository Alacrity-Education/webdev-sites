import React from 'react'
import { Extinguisher } from '@/components/Extinguisher'
import { A, Md } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getFirm } from '@/data/site'
import { T } from '@/i18n'
import { written } from '@/utilities/phone'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Items<T> = SectionProps & { items: T[] }

export const List: React.FC<Items<string>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="points prose-width">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  </Section>
)

/** The six steps of a check, with the same letters on the drawing. */
export const Checks: React.FC<Items<string>> = ({ items, ...section }) => (
  <Section {...section} wide>
    <div className="checks">
      <Extinguisher letters />
      <ol>
        {items.map((i, n) => (
          <li key={i}>
            <span aria-hidden="true" className="letter">
              {'abcdef'[n]}
            </span>
            <span>
              <Md>{i}</Md>
            </span>
          </li>
        ))}
      </ol>
    </div>
  </Section>
)

export const Cards: React.FC<Items<{ label: string; text: string; href?: string }>> = ({ items, ...section }) => (
  <Section {...section} wide>
    <ul className="cards">
      {items.map((i) => (
        <li className="card" key={i.label}>
          <h3>{i.href ? <A href={i.href}>{i.label}</A> : i.label}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

/** The firm's photos are small, so they are never shown wider than they are. */
export const Photos: React.FC<Items<{ photo: Media; caption?: string }>> = ({ items, ...section }) => (
  <Section {...section} wide>
    <ul className="photos">
      {items.map(({ photo, caption }) => (
        <li key={photo.id}>
          <figure>
            <img alt={photo.alt} height={photo.height} loading="lazy" src={photo.url} width={photo.width} />
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)

/** One photo beside a short text. */
export const Split: React.FC<SectionProps & { photo: Media }> = ({ photo, title, ...section }) => (
  <div className="split">
    <Section {...section} title={title} wide />
    <img alt={photo.alt} height={photo.height} loading="lazy" src={photo.url} width={photo.width} />
  </div>
)

type Course = { label: string; hours: string; need: string; who: string }

export const Courses: React.FC<Items<Course>> = ({ items, ...section }) => (
  <Section {...section} wide>
    <ul className="cards two">
      {items.map((c) => (
        <li className="card" key={c.label}>
          <h3>{c.label}</h3>
          <dl>
            {[
              ['Durată', c.hours],
              ['Pentru cine', c.who],
              ['Studii necesare', c.need],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>
                  <Md>{v!}</Md>
                </dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  </Section>
)

export const Quote: React.FC<SectionProps & { quote: string; name?: string }> = ({ quote, name, ...section }) => (
  <Section {...section}>
    <figure className="quote">
      <blockquote>
        <Md>{quote}</Md>
      </blockquote>
      {name && <figcaption>{name}</figcaption>}
    </figure>
  </Section>
)

export const Links: React.FC<Items<{ label: string; href: string }>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="links prose-width">
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </Section>
)

/** The numbers published for the extinguisher workshop. */
export const Workshop: React.FC<SectionProps> = async (section) => (
  <Section {...section}>
    <div className="phones-large">
      <Phones lang={section.lang} numbers={(await getFirm()).workshop} />
    </div>
  </Section>
)

export const Contact: React.FC<SectionProps> = async (section) => {
  const { address, email, fax, phones, workshop } = await getFirm()
  const t = T[section.lang]
  const facts: [string, React.ReactNode][] = [
    [t.phone, <Phones key="t" lang={section.lang} numbers={phones} />],
    [t.workshop, <Phones key="w" lang={section.lang} numbers={workshop} />],
    [t.fax, written(fax, section.lang)],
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
          <Md>{address.street}</Md>, {address.town}
          {section.lang === 'en' && ', Romania'}
        </address>
        <A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address.street}, ${address.town}`)}`} lang={section.lang}>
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
