import React from 'react'
import { A, Buttons } from '@/components/Md'
import { PhoneKey } from '@/components/ShopPhones'
import { getGlobal } from '@/data/site'
import type { Contact, Shop } from '@/types'
import { Section, type SectionProps } from './Section'

/** Street map drawn from OpenStreetMap. The labels are HTML, so they keep their size on phones. */
const Map: React.FC<{ shop: Shop }> = ({ shop: { map, mapNote } }) => (
  <figure className="map">
    <div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={map.alt} height={620} loading="lazy" src={map.src} width={1000} />
      {map.labels.map((l) => (
        <span aria-hidden="true" className={`map-label${l.wide ? ' map-wide' : ''}`} key={l.text} style={{ left: `${l.x}%`, top: `${l.y}%` }}>
          {l.text}
        </span>
      ))}
      <span aria-hidden="true" className="map-pin" style={{ left: `${map.pin[0]}%`, top: `${map.pin[1]}%` }}>
        {map.pinLabel}
      </span>
    </div>
    <figcaption>
      {mapNote} Date de hartă: <A href="https://www.openstreetmap.org/copyright">©&nbsp;contribuitorii OpenStreetMap</A>
    </figcaption>
  </figure>
)

export async function Shops({ maps, ...section }: SectionProps & { maps?: boolean }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <Section {...section}>
      <div className="shops">
        {c.shops.map((s) => (
          <article className="shop" id={s.id} key={s.id}>
            <h3>{s.address.replace(', Brașov', '')}</h3>
            <PhoneKey href={s.phone.href} label={s.phone.label} />
            <p className="hours-note">{c.hoursNote}</p>
            <dl className="hours">
              {s.hours.map(([d, h]) => (
                <div key={d}>
                  <dt>{d}</dt>
                  <dd>{h}</dd>
                </div>
              ))}
            </dl>
            {maps ? (
              <>
                <Map shop={s} />
                <Buttons actions={[s.route]} quiet />
              </>
            ) : (
              <p className="more">
                <A href={`/contact#${s.id}`}>Vedeți harta</A>
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
