'use client'

import React, { useEffect, useMemo, useState } from 'react'
import type { Part, PartList, PartRow } from '@/types'
import { Choice } from './Choice'
import { joined } from './Md'

type Shape = 'rb' | 'p' | 's'
const SHAPES: { value: Shape; label: string }[] = [
  { value: 'rb', label: 'Semirotund, burlan rotund' },
  { value: 'p', label: 'Dreptunghiular' },
  { value: 's', label: 'Alte piese' },
]
const DOTS: Record<string, string> = { zn: '#c3c8cb', c2: '#4a3029', c5: '#383e42', c6: '#7a7b7a', c4: '#d8d7cd', c7: '#114232', c9: '#8d4931' }
const ASK = 'cod la telefon'

/** The published gutter parts of one material. Choosing sizes hides what does not fit; ticked rows make a list to send. */
export function PartFinder({ list, material, email, store }: { list: PartList; material: string; email: string; store: string }) {
  const [finish, setFinish] = useState(list.finishes[0]!.id)
  const [shape, setShape] = useState<Shape>('rb')
  const [width, setWidth] = useState(0)
  const [pipe, setPipe] = useState(0)
  const [chosen, setChosen] = useState<string[]>([])
  const [copied, setCopied] = useState(false)

  // From the home page: ?latime=33&finisaj=c5. The ticked list survives a visit to another page of the site.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const w = Number(q.get('latime'))
    if (list.pieces.some((p) => p.rows.some((r) => r.w === w))) setWidth(w)
    const f = q.get('finisaj')
    if (list.finishes.some((x) => x.id === f)) setFinish(f!)
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem(store) ?? '[]')
      if (Array.isArray(saved)) setChosen(saved.filter((s): s is string => typeof s === 'string'))
    } catch {}
  }, [list, store])
  const choose = (next: string[]) => {
    setChosen(next)
    setCopied(false)
    try {
      sessionStorage.setItem(store, JSON.stringify(next))
    } catch {}
  }

  const inShape = useMemo(() => list.pieces.filter((p) => shape.includes(p.g)), [list, shape])
  const sizes = (k: 'w' | 'd') => [...new Set(inShape.flatMap((p) => p.rows.flatMap((r) => r[k] ?? [])))].sort((a, b) => a - b)
  const [widths, pipes] = [sizes('w'), sizes('d')]
  const w = widths.includes(width) ? width : 0
  const d = pipes.includes(pipe) ? pipe : 0

  const fits = (r: PartRow) => r.c[finish] && (!w || !r.w || r.w === w) && (!d || !r.d || r.d === d)
  const shown = inShape.map((p) => ({ ...p, rows: p.rows.filter(fits) })).filter((p) => p.rows.length)
  const count = shown.reduce((n, p) => n + p.rows.length, 0)

  const finishLabel = list.finishes.find((f) => f.id === finish)!.label
  const line = (p: Part, r: PartRow) => {
    const code = r.c[finish]!
    return `${p.n}, ${r.s}${r.l ? `, ${r.l}` : ''}${list.finishes.length > 1 ? `, ${finishLabel}` : ''}: ${code === '?' ? ASK : `cod ${code}`}`
  }
  const message = [`Bună ziua, vă rog o ofertă pentru aceste piese (${material}):`, '', ...chosen.map((c) => `${c}, cantitate: `), '', 'Localitatea:', 'Telefon:']
  const mail = `mailto:${email}?subject=${encodeURIComponent(`Cerere de ofertă: ${material}`)}&body=${encodeURIComponent(message.join('\r\n'))}`

  return (
    <div className="finder">
      <div className="finder-choices">
        {list.finishes.length > 1 && (
          <Choice
            legend="Material și culoare"
            onChange={setFinish}
            options={list.finishes.map((f) => ({ value: f.id, label: f.label, dot: DOTS[f.id] }))}
            value={finish}
          />
        )}
        <Choice legend="Formă" onChange={setShape} options={SHAPES} value={shape} />
        {widths.length > 0 && (
          <Choice
            legend="Lățimea desfășurată a jgheabului"
            onChange={setWidth}
            options={[{ value: 0, label: 'Toate' }, ...widths.map((v) => ({ value: v, label: `${v} cm` }))]}
            value={w}
          />
        )}
        {pipes.length > 0 && (
          <Choice
            legend="Diametrul burlanului"
            onChange={setPipe}
            options={[{ value: 0, label: 'Toate' }, ...pipes.map((v) => ({ value: v, label: `${v} mm` }))]}
            value={d}
          />
        )}
      </div>
      <p aria-live="polite" className="finder-count">
        <strong>{shown.length === 1 ? 'O piesă' : `${shown.length} ${shown.length > 19 ? 'de ' : ''}piese`}</strong>
        {`, ${count} ${count === 1 ? 'cod' : count > 19 && (count % 100 === 0 || count % 100 > 19) ? 'de coduri' : 'coduri'}. Bifați ce vă trebuie și trimiteți lista.`}
      </p>
      <ul className="parts">
        {shown.map((p) => (
          <li key={p.n}>
            <div className="part-image">
              {p.img && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt=""
                  decoding="async"
                  height={p.img[2]}
                  loading="lazy"
                  src={`https://vt-trading.ro/images/${encodeURIComponent(p.img[0])}`}
                  width={p.img[1]}
                />
              )}
            </div>
            <h3>{p.n}</h3>
            <ul>
              {p.rows.map((r) => {
                const code = r.c[finish]!
                const id = line(p, r)
                return (
                  <li key={id}>
                    <label>
                      <input
                        checked={chosen.includes(id)}
                        onChange={(e) => choose(e.target.checked ? [...chosen, id] : chosen.filter((c) => c !== id))}
                        type="checkbox"
                      />
                      <span className="part-size">
                        {r.s.replace(/(?<!·) (?=[×+\d]|c?mm?(?!\p{L}))/gu, '\u00a0').replace('/', '/\u200b')}
                        {r.l && <small>{r.l}</small>}
                      </span>
                      <span className="part-code">{code === '?' ? ASK : code}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>
      {chosen.length > 0 && (
        <div aria-label="Lista dumneavoastră" className="basket" role="region">
          <details>
            <summary aria-live="polite">
              {chosen.length === 1 ? 'O poziție bifată' : `${chosen.length} ${chosen.length > 19 ? 'de ' : ''}poziții bifate`}
            </summary>
            <ul>
              {chosen.map((c) => (
                <li key={c}>
                  <span>{joined(c)}</span>
                  <button aria-label={`Scoateți din listă: ${c}`} onClick={() => choose(chosen.filter((x) => x !== c))} type="button">
                    Scoateți
                  </button>
                </li>
              ))}
            </ul>
          </details>
          <p className="actions">
            <a className="btn" href={mail}>
              Trimiteți lista pe e-mail
            </a>
            <button
              className="btn btn-line"
              onClick={() => navigator.clipboard?.writeText(message.join('\n')).then(() => setCopied(true), () => setCopied(false))}
              type="button"
            >
              {copied ? 'Copiată' : 'Copiați lista'}
            </button>
            <button className="btn btn-line" onClick={() => choose([])} type="button">
              Goliți
            </button>
          </p>
        </div>
      )}
    </div>
  )
}
