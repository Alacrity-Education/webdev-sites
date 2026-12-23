import React from 'react'
import { joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { Section, type SectionProps } from './Section'

type Point = { town: string; address: string[]; phones: string[]; map?: string; missing?: string; confirm?: string }

/** The five points of work, from content/globals/locations.json. */
export async function Locations({ note, ...section }: SectionProps & { note?: string }) {
  const { points } = await getGlobal<{ points: Point[] }>('locations')
  return (
    <Section {...section}>
      <ul className="points">
        {points.map((p) => (
          <li key={p.town}>
            <h3>{p.town}</h3>
            <div>
              {p.address.map((l) => (
                <p key={l}>{joined(l)}</p>
              ))}
              {p.missing && (
                <p className="missing">
                  <strong>De completat:</strong> {p.missing}
                </p>
              )}
              {p.confirm && <p>{joined(p.confirm)}</p>}
              {p.map && (
                <p>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.map)}`}>
                    Căutați adresa pe hartă<span aria-hidden="true">{'\u2060\u00a0↗'}</span>
                    <span className="sr"> ({p.town}, pe alt site)</span>
                  </a>
                </p>
              )}
            </div>
            <p className="phones">
              {p.phones.map((t) => (
                <a href={`tel:+4${t.replace(/ /g, '')}`} key={t}>
                  {t.replace(/ /g, '\u00a0')}
                </a>
              ))}
            </p>
          </li>
        ))}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
