import React from 'react'
import { Photo } from '@/components/Photo'
import { getModels, photoOf } from '@/data/site'
import { DrawingSprite, DrawingUse } from '@/drawings'
import { t } from '@/strings'
import type { Lang, Model, Size } from '@/types'
import { Section, type SectionProps, Source } from './Section'

const NB = ' '

/** Sizes as the company writes them, in millimetres; the same size with two terraces becomes one line. */
const lines = (sizes: Size[], lang: Lang) => {
  const s = t(lang)
  const out: string[] = []
  const rects = new Map<string, number[]>()
  for (const z of sizes) {
    if (z.kind === 'rect') {
      const key = `${z.w}${NB}×${NB}${z.d}${NB}mm`
      if (z.terraceSize) out.push(`${key} + ${s.terrace} ${z.terraceSize.join(`${NB}×${NB}`)}${NB}mm`)
      else rects.set(key, [...(rects.get(key) ?? []), ...(z.terrace ? [z.terrace] : [])])
    } else if (z.kind === 'round') out.push(`${s.diameter} ${z.d}${NB}mm`)
    else if (z.kind === 'text') out.push(z.text.replaceAll(' ', NB))
    else {
      const area = String(z.area).replace('.', ',')
      out.push(`${s[z.kind]}, ${s.side} ${z.l}${NB}mm, ${s.diameter} ${z.d}${NB}mm, ${area}${NB}m²`)
    }
  }
  return [...[...rects].map(([k, ts]) => (ts.length ? `${k} + ${s.terrace} ${ts.join(` ${s.or} `)}${NB}mm` : k)), ...out]
}

const long = (z: Size) => (z.kind === 'rect' ? Math.max(z.w, z.d) : z.kind === 'text' ? 0 : z.d)
/** The drawing that stands in for a missing photo, by list. */
const ART: Record<string, string> = {
  carports: 'carport', furniture: 'furniture', garages: 'garage', garden: 'garden', gazebos: 'gazebo',
  pavilions: 'pavilion', pergolas: 'pergola', saunas: 'sauna', terraces: 'terrace', tubs: 'tub',
}
const BOX = 96

/** The outlines of all published sizes, one inside the other, at the same scale for the whole list. */
const Plan: React.FC<{ sizes: Size[]; max: number }> = ({ sizes, max }) => {
  const k = (BOX - 4) / max
  const area = (z: Size) => (z.kind === 'rect' ? z.w * z.d : z.kind === 'text' ? 0 : z.d * z.d)
  const shapes = sizes.filter((z) => z.kind !== 'text').sort((a, b) => area(b) - area(a))
  const height = Math.max(...shapes.map((z) => (z.kind === 'rect' ? Math.min(z.w, z.d) : z.d))) * k + 4
  const c = height / 2
  return (
    <svg aria-hidden="true" className="plan" height={height.toFixed(1)} viewBox={`0 0 ${BOX} ${height.toFixed(1)}`} width={BOX}>
      <g fill="var(--honey)" fillOpacity=".55" stroke="var(--brown)" strokeWidth="1.5">
        {shapes.map((z, i) => {
          if (z.kind === 'rect') {
            const [w, h] = [Math.max(z.w, z.d) * k, Math.min(z.w, z.d) * k]
            return <rect height={h.toFixed(1)} key={i} width={w.toFixed(1)} x="2" y={(height - 2 - h).toFixed(1)} />
          }
          const r = (z.d * k) / 2
          if (z.kind === 'round') return <circle cx={c} cy={c} key={i} r={r.toFixed(1)} />
          const n = z.kind === 'hex' ? 6 : 8
          const pts = Array.from({ length: n }, (_, j) => {
            const a = ((j + (n === 8 ? 0.5 : 0)) * 2 * Math.PI) / n
            return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`
          })
          return <polygon key={i} points={pts.join(' ')} />
        })}
      </g>
    </svg>
  )
}

/** Models with photo and published sizes; those without sizes follow with photo and name. */
export const Models = async ({ list, source, ...section }: SectionProps & { list: string; source?: string }) => {
  const { lang } = section
  const s = t(lang)
  const items = await getModels(list)
  const sized = items.filter((m): m is Model & { sizes: Size[] } => !!m.sizes)
  const names = items.filter((m) => !m.sizes)
  const max = Math.max(...sized.flatMap((m) => m.sizes.map(long)))
  const art = ART[list]
  if (!art) throw new Error(`src/blocks/Models.tsx: no drawing for "${list}"`)
  const picture = (m: Model) => (
    <Photo photo={photoOf(m, lang)}>
      <DrawingUse name={art} />
    </Photo>
  )
  return (
    <Section {...section}>
      <DrawingSprite name={art} />
      {sized.length > 0 && (
        <ul className="models">
          {sized.map((m) => (
            <li key={m.name[lang]}>
              {picture(m)}
              {m.sizes.some((z) => z.kind !== 'text') ? <Plan max={max} sizes={m.sizes} /> : <span className="plan" />}
              <div>
                <h3>
                  {m.name[lang]}
                  {m.new && <em className="new">{s.isNew}</em>}
                </h3>
                <ul>
                  {lines(m.sizes, lang).map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      )}
      {sized.length > 0 && names.length > 0 && <h3 className="tiles-title">{s.noSize}</h3>}
      {names.length > 0 && (
        <ul className="tiles">
          {names.map((m) => (
            <li key={m.name[lang]}>
              {picture(m)}
              <h3>
                {m.name[lang]}
                {m.new && <em className="new">{s.isNew}</em>}
              </h3>
            </li>
          ))}
        </ul>
      )}
      <Source lang={lang}>{source}</Source>
    </Section>
  )
}
