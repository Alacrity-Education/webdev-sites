import React from 'react'
import { A, joined, Md, Phone } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getCompany } from '@/data/site'
import { Section, type SectionProps } from './Section'

const S = {
  ro: { map: 'Poziția pe Google Maps', office: 'Sediul central', drawing: 'Harta României cu sediul din Oradea și balastierele de la Zimandu Nou și Codlea', photo: 'Fotografia balastierei Codlea' },
  hu: { map: 'Helyszín a Google Térképen', office: 'Központ', drawing: 'Románia térképe a nagyváradi székhellyel, valamint a Zimandu Nou-i és a codleai kavicsbányával', photo: 'A codleai kavicsbánya fényképe' },
}
const HEAD = { x: 107, y: 111, name: { ro: 'Oradea', hu: 'Nagyvárad' } }

/** Both pits: map, address and whom to call. `full` lists every published contact, with a photo. */
export async function Pits({ full, missing, ...section }: SectionProps & { full?: boolean; missing?: string }) {
  const c = await getCompany()
  const { locale } = section
  const s = S[locale]
  const cards = c.pits.map((p) => (
    <article className="pit" id={full ? p.id : undefined} key={p.id}>
      {full &&
        (p.image ? (
          <Picture locale={locale} media={p.image} />
        ) : (
          <p className="placeholder">
            <strong>{missing}</strong> {s.photo}
          </p>
        ))}
      <h3>{p.title[locale]}</h3>
      <p>{joined(p.address[locale])}</p>
      <dl className="facts">
        {(full ? p.rows : [{ label: p.main.label, lines: [p.main.phone] }]).map((r) => (
          <div key={r.label.ro}>
            <dt>{r.label[locale]}</dt>
            {r.lines.map((l) => (
              <dd key={l}>{/^0[\d ]+$/.test(l) ? <Phone n={l} /> : <Md>{l}</Md>}</dd>
            ))}
          </div>
        ))}
      </dl>
      <p>
        <A href={p.map}>{s.map}</A>
      </p>
    </article>
  ))
  return (
    <Section {...section}>
      {full ? (
        <div className="pits-full">{cards}</div>
      ) : (
        <div className="pits">
          <svg aria-label={s.drawing} className="map" role="img" viewBox="-4 -4 608 430">
            <path d={c.outline} />
            <circle cx={HEAD.x} cy={HEAD.y} r="6" />
            <text x={HEAD.x + 14} y={HEAD.y - 1}>
              {HEAD.name[locale]}
            </text>
            <text className="small" x={HEAD.x + 14} y={HEAD.y + 20}>
              {s.office}
            </text>
            {c.pits.map((p) => (
              <g key={p.id}>
                <path className="mark" d={`M${p.x - 22} ${p.y} ${p.x} ${p.y - 11} ${p.x + 22} ${p.y} ${p.x} ${p.y + 11}Z`} />
                <text x={p.x + 30} y={p.y + 3}>
                  {p.name}
                </text>
                <text className="small" x={p.x + 30} y={p.y + 24}>
                  {p.county[locale]}
                </text>
              </g>
            ))}
          </svg>
          <div className="pits-list">{cards}</div>
        </div>
      )}
    </Section>
  )
}
