import React from 'react'
import { A } from '@/components/Md'
import { RomaniaMap } from '@/components/RomaniaMap'
import { getLocations } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

const maps = (address: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
const Phones: React.FC<{ phones: string[] }> = ({ phones }) => (
  <p className="phones">
    {phones.map((p) => (
      <a href={tel(p)} key={p}>
        {p}
      </a>
    ))}
  </p>
)

/** Front page: the map of the country beside every city with its phone. */
export const Cities: React.FC<SectionProps & { partnersText: string }> = async ({ partnersText, ...section }) => {
  const { points, partners } = await getLocations()
  const towns = [...new Set(partners.flatMap((p) => p.places.map((l) => l.city)))]
  return (
    <Section {...section}>
      <div className="cities">
        <div>
          <ul className="city-list">
            {points.map((p) => (
              <li key={p.id}>
                <A href={`/contact#${p.id}`}>{p.city}</A>
                <a className="nowrap" href={tel(p.phones[0]!)}>
                  <span className="sr">Sunați la {p.city}: </span>
                  {p.phones[0]}
                </a>
              </li>
            ))}
          </ul>
          <p className="after">
            <strong>{partnersText}</strong> {towns.slice(0, -1).join(', ')} și {towns.at(-1)}. <A href="/contact#colaboratori">Vedeți datele lor</A>
          </p>
        </div>
        <RomaniaMap partners={partners} points={points} />
      </div>
    </Section>
  )
}

/** Contact page: every point of work, with hours. */
export const Points: React.FC<SectionProps> = async (section) => {
  const { points } = await getLocations()
  return (
    <Section {...section}>
      <nav aria-label="Orașe">
        <ul className="jump">
          {points.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`}>{p.city}</a>
            </li>
          ))}
          <li>
            <a href="#colaboratori">Colaboratori</a>
          </li>
        </ul>
      </nav>
      <ul className="points">
        {points.map((p) => (
          <li className="point" id={p.id} key={p.id}>
            <h3>{p.city}</h3>
            <Phones phones={p.phones} />
            <dl className="hours">
              {p.hours.map(([days, time]) => (
                <div key={days}>
                  <dt>{days}</dt>
                  <dd>{time}</dd>
                </div>
              ))}
            </dl>
            <address>
              {p.address.map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
            </address>
            <p className="point-links">
              <a href={`mailto:${p.email}`}>{p.email}</a>
              <A href={maps(`${p.street}, ${p.city}`)}>
                Traseu<span className="sr"> spre {p.city}</span>
              </A>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Contact page: the firms Sonorom names as its collaborators. */
export const Partners: React.FC<SectionProps> = async (section) => {
  const { partners } = await getLocations()
  return (
    <Section {...section}>
      <ul className="points">
        {partners.map((p) => (
          <li className="point" key={p.name}>
            <h3>{p.name}</h3>
            <Phones phones={p.phones} />
            {p.places.map((l) => (
              <address key={l.address}>
                <strong className="line">{l.city}</strong>
                {l.address}
              </address>
            ))}
            {(p.email || p.web) && (
              <p className="point-links">
                {p.email && <a href={`mailto:${p.email}`}>{p.email}</a>}
                {p.web && <A href={p.web.href}>{p.web.label}</A>}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
