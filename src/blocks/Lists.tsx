import Link from 'next/link'
import React from 'react'
import { A, Md, T } from '@/components/Md'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Items<T> = SectionProps & { items: T[] }

export const Points: React.FC<{ items: string[]; ordered?: boolean }> = ({ items, ordered }) => {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag className={ordered ? 'numbered' : 'points'}>
      {items.map((item, i) => (
        <li key={i}>
          <Md>{item}</Md>
        </li>
      ))}
    </Tag>
  )
}

export const List: React.FC<Items<string>> = ({ items, ...section }) => (
  <Section {...section}>
    <Points items={items} />
  </Section>
)

export type Fact = [name: string, value: string]
export const FactList: React.FC<{ facts: Fact[] }> = ({ facts }) => (
  <dl className="facts">
    {facts.map(([name, value]) => (
      <div key={name}>
        <dt>
          <Md>{name}</Md>
        </dt>
        <dd>
          <Md>{value}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

export const Facts: React.FC<SectionProps & { facts: Fact[] }> = ({ facts, ...section }) => (
  <Section {...section}>
    <FactList facts={facts} />
  </Section>
)

type Programme = { what: string; code: string; note?: string; href: string }

/** What people do at work on the left, the programme for it on the right. The whole row is the link. */
export const Programmes: React.FC<SectionProps & { groups: { label?: string; items: Programme[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map(({ label, items }) => (
      <div className="programmes" key={label ?? 'all'}>
        {label && <h3>{label}</h3>}
        <ul>
          {items.map(({ what, code, note, href }) => (
            <li key={href}>
              <p>
                <Md>{what}</Md>
              </p>
              <div>
                <Link href={href}>
                  <T>{code}</T>
                </Link>
                {note && (
                  <span>
                    <Md>{note}</Md>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)

/** Small pictures at their own size, side by side. */
export const Photos: React.FC<Items<{ image: Media; caption: string }>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="photos">
      {items.map(({ image, caption }) => (
        <li key={image.id}>
          <figure>
            <img alt={image.alt} height={image.height} loading="lazy" src={image.url} width={image.width} />
            <figcaption>{caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)

export const Links: React.FC<Items<{ label: string; href: string; text: string }>> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="links">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <A href={i.href}>{i.label}</A>
          </h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)

type Standard = { code: string; title: string; ro?: boolean; text?: string; href?: string; link?: string }

/** Standards for order. Titles are in English unless `ro`. */
export const Standards: React.FC<SectionProps & { groups: { label?: string; note?: string; items: Standard[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map(({ label, note, items }) => (
      <div className="standards" key={label ?? 'all'}>
        {label && <h3>{label}</h3>}
        {note && (
          <p className="prose">
            <Md>{note}</Md>
          </p>
        )}
        <ul>
          {items.map(({ code, title, ro, text, href, link }) => (
            <li key={code + title}>
              <b>{code}</b>
              <div>
                <p lang={ro ? undefined : 'en'}>{title}</p>
                {text && (
                  <p className="about">
                    <Md>{text}</Md>
                  </p>
                )}
              </div>
              {href && (
                <A href={href}>
                  {link ?? 'Cuprins PDF'}
                  <span className="sr"> {code}</span>
                </A>
              )}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)
