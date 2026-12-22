'use client'

import React, { useState } from 'react'

import type { Trail } from './types'
import { markColor, Waymark } from './ui'

/**
 * The park, drawn from the administration's own files: boundary and zones from
 * the published shapefiles (public/harta/parc.svg), trails from the tourist map
 * in the visiting strategy and the published GPX. Units: 10 m, y down, origin at
 * Stereo 70 (572000, 305500). Names are HTML over the drawing, so they keep
 * their size at every zoom.
 */
type Box = [x: number, y: number, w: number, h: number]
const VIEWS = {
  parc: { label: 'Tot parcul', box: [150, -30, 4160, 2350] },
  centru: { label: 'Zona Comana', box: [860, 640, 1660, 1107] },
  est: { label: 'Măgura-Zboiu', box: [3790, 850, 660, 440] },
} satisfies Record<string, { label: string; box: Box }>
export type View = keyof typeof VIEWS

/** [name, x, y, shown on phones] */
const PLACES: [string, number, number, boolean?][] = [
  ['Comana', 1985, 805, true],
  ['Vlad Țepeș', 1850, 1270, true],
  ['Mihai Bravu', 1345, 1130, true],
  ['Călugăreni', 810, 721, true],
  ['Crânguri', 675, 456],
  ['Singureni', 404, 183, true],
  ['Brăniștari', 1158, 712],
  ['Budeni', 1755, 595],
  ['Grădiștea', 2098, 368, true],
  ['Falaștoaca', 2262, 515],
  ['Crucea de Piatră', 810, 971],
  ['Uzunu', 540, 1050],
  ['Hulubești', 353, 868],
  ['Prundu', 2674, 1662, true],
  ['Puieni', 2352, 1862],
  ['Pietrele', 1756, 2015, true],
  ['Zboiu', 3283, 1280],
]
/** No room for these on phones while the whole park is shown. */
const CROWDED = ['Balta Comana', 'Mihai Bravu']
/** Fully protected areas, as named in the visiting strategy. */
const AREAS: [string, number, number, boolean?][] = [
  ['Balta Comana', 1500, 830, true],
  ['Rezervația de ghimpe', 1700, 1035],
  ['Rezervația de bujor', 2200, 1425],
  ['Fântânele', 1010, 855],
  ['Măgura-Zboiu', 4110, 1060, true],
]

export const ParkMap: React.FC<{
  trails?: Trail[]
  start: View
  active?: string | null
  view?: View
  onView?: (v: View) => void
  onPick?: (key: string) => void
}> = ({ trails, start, active, view, onView, onPick }) => {
  const [own, setOwn] = useState<View>(start)
  const current = view ?? own
  const [x, y, w, h] = VIEWS[current].box as Box
  const at = (px: number, py: number) =>
    px > x + w * 0.02 && px < x + w * 0.98 && py > y + h * 0.02 && py < y + h * 0.97
      ? { left: `${((px - x) / w) * 100}%`, top: `${((py - y) / h) * 100}%` }
      : null
  const drawn = trails?.filter((t) => t.path) ?? []
  const name = (kind: string) =>
    function Name([label, px, py, main]: [string, number, number, boolean?]) {
      const pos = at(px, py)
      return (
        pos && (
          <span
            className={kind}
            data-crowded={(current === 'parc' && CROWDED.includes(label)) || undefined}
            data-edge={px < x + w * 0.08 ? 'start' : px > x + w * 0.92 ? 'end' : undefined}
            data-minor={!main || undefined}
            key={label}
            style={pos}
          >
            {label}
          </span>
        )
      )
    }
  return (
    <figure className="map" data-view={current}>
      <div className="map-frame" style={{ aspectRatio: `${w} / ${h}` }}>
        <svg
          aria-label={
            trails
              ? 'Harta traseelor marcate din Parcul Natural Comana'
              : 'Harta zonelor de protecție din Parcul Natural Comana'
          }
          role="img"
          viewBox={`${x} ${y} ${w} ${h}`}
        >
          <use href="/harta/parc.svg#baza" />
          {drawn.map((t) => (
            <g data-off={(active && active !== t.key) || undefined} key={t.id}>
              <path className="map-case" d={t.path} />
              <path className="map-trail" d={t.path} stroke={markColor(t.mark)} />
            </g>
          ))}
        </svg>
        {/* The names repeat what the text next to the map says. */}
        <div aria-hidden="true" className="map-names">
          {PLACES.map(name('map-place'))}
          {AREAS.map(name('map-area'))}
          {drawn.map((t) => {
            const pos = at(...t.pin!)
            return (
              pos && (
                <span
                  className="map-mark"
                  data-off={(active && active !== t.key) || undefined}
                  key={t.id}
                  onClick={() => onPick?.(t.key)}
                  style={pos}
                  title={t.name}
                >
                  <Waymark mark={t.mark} size={26} />
                </span>
              )
            )
          })}
        </div>
      </div>
      <figcaption>
        <div aria-label="Zona afișată" className="map-views" role="group">
          {(Object.keys(VIEWS) as View[]).map((v) => (
            <button
              aria-pressed={v === current}
              key={v}
              onClick={() => {
                setOwn(v)
                onView?.(v)
              }}
              type="button"
            >
              {VIEWS[v].label}
            </button>
          ))}
        </div>
        <ul className="map-legend">
          <li className="z-zpi">Protecție integrală</li>
          <li className="z-balta">Balta Comana, protecție integrală</li>
          <li className="z-zmd">Management durabil</li>
          <li className="z-zdd">Dezvoltare durabilă (localități)</li>
        </ul>
      </figcaption>
    </figure>
  )
}
