import Link from 'next/link'
import React from 'react'
import { joined, Md } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { getServices } from '@/data/site'
import type { Lang, Service } from '@/types'
import { Section, type SectionProps } from './Section'

/** Front page: the three groups of services, each with one picture and links to its services. */
export async function Groups({ more, ...section }: SectionProps & { more: string }) {
  const { groups, items } = await getServices()
  const { lang } = section
  const get = (key: string) => items.find((s) => s.key === key)!
  return (
    <Section {...section}>
      <div className="groups">
        {groups.map((g) => (
          <div className="card" key={g.title.ro}>
            <div className="card-photo">
              <Photo className="render" lang={lang} photo={get(g.cover).image} />
            </div>
            <div className="card-text">
              <h3>{joined(g.title[lang])}</h3>
              <p>{joined(g.text[lang])}</p>
              <ul>
                {g.keys.map((k) => (
                  <li key={k}>
                    <Link href={`/${get(k).slug[lang]}`}>{joined(get(k).title[lang])}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <p className="more">
        <Md>{more}</Md>
      </p>
    </Section>
  )
}

const Tile: React.FC<{ s: Service; lang: Lang }> = ({ s, lang }) => (
  <li>
    <Link className="card tile" href={`/${s.slug[lang]}`}>
      <span className="card-photo">
        <Photo className="render" lang={lang} photo={{ ...s.image, alt: '', altEn: '' }} />
      </span>
      <span className="card-text">
        <strong>{joined(s.title[lang])}</strong>
        <span>{joined(s.lead[lang])}</span>
      </span>
    </Link>
  </li>
)

/** Services page: every service, in the three groups. */
export async function Tiles({ lang }: { lang: Lang }) {
  const { groups, items } = await getServices()
  return groups.map((g) => (
    <Section key={g.title.ro} lang={lang} title={g.title[lang]}>
      <ul className="tiles">
        {g.keys.map((k) => (
          <Tile key={k} lang={lang} s={items.find((s) => s.key === k)!} />
        ))}
      </ul>
    </Section>
  ))
}
