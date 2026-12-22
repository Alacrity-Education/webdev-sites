import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Shop } from '@/types'
import { tel } from '@/utilities/phone'
import { Section, type SectionProps } from './Section'

type Data = { read: string; source: string; shops: Shop[] }

const place = (s: Shop) => (/^(Str|Bd)\./.test(s.name) ? `${s.name}, ${s.address}` : s.address)
const directions = (s: Shop) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${place(s)}, România`)}`

/** The four shops: address, hours, phone, directions. The hours carry no date, so every use of them asks people to phone first. */
export const Shops: React.FC<SectionProps & { map?: string }> = async ({ map, ...section }) => {
  const { read, source, shops } = await getGlobal<Data>('shops')
  return (
    <Section {...section}>
      <ul className="shops">
        {shops.map((s) => (
          <li id={s.id} key={s.id}>
            <h3>{joined(s.name)}</h3>
            <p>{joined(s.address)}</p>
            <a className="btn" href={tel(s.phone)}>
              <span className="sr">Sunați la </span>
              {s.phone}
            </a>
            <dl>
              {s.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            {s.note && <p className="small">{joined(s.note)}</p>}
            <p className="route">
              <A href={directions(s)}>Traseu pe hartă</A>
            </p>
          </li>
        ))}
      </ul>
      <p className="note">
        <Md>{`**Sunați înainte de a veni.** Programul este cel de pe [pagina de contact Eco Fresh](${source}), citită la ${read}. Pagina nu spune de când este valabil; cel mai nou anunț de acolo este din august 2025. Un program pentru sărbători nu este publicat.`}</Md>
        {map && (
          <>
            {' '}
            <A href={map}>Harta publicată de Eco Fresh</A>
          </>
        )}
      </p>
    </Section>
  )
}
