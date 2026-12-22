import React from 'react'
import type { MapPlace, Trail, TrailMapData, VillageLoop } from '@/types'
import { PAINT } from './Waymark'

type Line = Pick<Trail, 'number' | 'path' | 'waymark' | 'label'>

const Scale: React.FC<{ x: number; y: number; perKm: number; km: number }> = ({ x, y, perKm, km }) => (
  <g className="map-scale" transform={`translate(${x} ${y})`}>
    <path d={`M0 -7V0H${perKm * km}V-7`} />
    <text x={(perKm * km) / 2} y="-9" textAnchor="middle">
      {km} km
    </text>
  </g>
)

const North: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g className="map-north" transform={`translate(${x} ${y})`}>
    <path d="M0 -26 9 0 0 -6 -9 0Z" />
    <text y="18" textAnchor="middle">
      N
    </text>
  </g>
)

const Place: React.FC<{ p: MapPlace }> = ({ p }) => {
  // Beside the point, or on its own line above or below where the lines are dense
  const beside = p.side === 'start' || p.side === 'end'
  const at = beside ? { x: p.side === 'start' ? 13 : -13, y: 8 } : { x: -14, y: p.side === 'below' ? 40 : -16 }
  return (
    <g className={`map-place map-${p.kind}`} transform={`translate(${p.x} ${p.y})`}>
      {p.kind === 'varf' ? <path d="M0 -8 8 6H-8z" /> : p.kind === 'cabana' ? <path d="M-8 7V-1L0 -8 8 -1V7z" /> : <circle r={p.kind === 'sat' ? 7 : 4.5} />}
      <text {...at} textAnchor={p.side === 'end' ? 'end' : 'start'}>
        {p.name}
      </text>
    </g>
  )
}

/** All trails from the association's GPX tracks; `active` is drawn on top and the others fade. */
export const TrailMap: React.FC<{
  map: Pick<TrailMapData, 'viewBox' | 'unitsPerKm' | 'places'>
  trails: Line[]
  active?: number | null
  visible?: number[]
  title: string
}> = ({ map, trails, active, visible, title }) => {
  const [w, h] = map.viewBox
  const shown = visible ?? trails.map((t) => t.number)
  const order = [...trails].sort((a, b) => Number(a.number === active) - Number(b.number === active))
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`trail-map${active ? ' has-active' : ''}`} role="img" aria-label={title}>
      {order.map((t) => (
        <g key={t.number} className={`map-trail${t.number === active ? ' is-active' : ''}${shown.includes(t.number) ? '' : ' is-off'}`}>
          <path d={t.path} className="map-casing" />
          <path d={t.path} stroke={PAINT[t.waymark.colour]} className="map-line" />
        </g>
      ))}
      {map.places.map((p) => (
        <Place key={p.name} p={p} />
      ))}
      {order.map((t) => (
        <g
          key={t.number}
          className={`map-number${t.number === active ? ' is-active' : ''}${shown.includes(t.number) ? '' : ' is-off'}`}
          transform={`translate(${t.label[0]} ${t.label[1]})`}
        >
          <circle r="15" />
          <text y="7" textAnchor="middle">
            {t.number}
          </text>
        </g>
      ))}
      <Scale x={w - 56 * 3 - 24} y={h - 20} perKm={map.unitsPerKm} km={3} />
      <North x={w - 34} y={48} />
    </svg>
  )
}

const LOOP: Record<string, string> = { albastru: PAINT.albastru, galben: PAINT.galben, rosu: PAINT.rosu, portocaliu: '#e2701f' }

export const VillageMap: React.FC<{ map: TrailMapData['village']; title: string }> = ({ map, title }) => {
  const [w, h] = map.viewBox
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="trail-map village-map" role="img" aria-label={title}>
      {map.loops.map((l: VillageLoop) => (
        <g key={l.name} className="map-trail">
          <path d={l.path} className="map-casing" />
          <path d={l.path} stroke={LOOP[l.colour]} className="map-line" strokeDasharray={l.symbol === 'ghinda' ? '16 15' : l.symbol === 'mar' ? undefined : '1 13'} />
        </g>
      ))}
      <Scale x={w - map.unitsPerKm - 20} y={h - 18} perKm={map.unitsPerKm} km={1} />
      <North x={w - 30} y={44} />
    </svg>
  )
}
