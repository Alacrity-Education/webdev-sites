'use client'
import React, { useState } from 'react'
import { FLOORS } from '@/site/plan'
import { Photos } from './Photos'
import type { Media } from '@/types'

type Floor = (typeof FLOORS)[number]
type P = [number, number]

const Drawing: React.FC<{ floor: Floor; on: string | null; set: (id: string | null) => void }> = ({ floor, on, set }) => {
  const { at } = floor
  const pts = (shape: P[]) => shape.map((p) => at(p).join(',')).join(' ')
  const rect = ([a, b, c, d]: [number, number, number, number]): P[] => [[a, b], [c, b], [c, d], [a, d]]
  const middle = (shape: P[]): P => {
    const xs = shape.map((p) => p[0])
    const ys = shape.map((p) => p[1])
    return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2]
  }
  const { box: s, split } = floor.stairs
  const treads = Array.from({ length: 7 }, (_, i) => s[1] + ((s[3] - s[1]) * (i + 2)) / 9)
  const room = (r: Floor['rooms'][number]) => {
    const [x, y] = at(r.label ?? middle(r.shape))
    return (
      <g className={`room${r.outside ? ' room-out' : ''}`} data-on={on === r.id || undefined} key={r.id} onPointerEnter={() => set(r.id)}>
        <polygon points={pts(r.shape)} />
        <text x={x} y={y - 4}>
          {r.name}
        </text>
        <text className="room-area" x={x} y={y + 32}>
          {r.area}
          <tspan className="room-unit"> m²</tspan>
        </text>
      </g>
    )
  }
  return (
    <svg
      aria-label={`Planul casei, ${floor.title.toLowerCase()}: ${floor.rooms.map((r) => `${r.name} ${r.area} m²`).join(', ')}`}
      className="plan-drawing"
      onPointerLeave={() => set(null)}
      role="img"
      viewBox="-6 -6 990 1170"
    >
      {floor.steps && <polygon className="plan-steps" points={pts(floor.steps)} />}
      {floor.rooms.filter((r) => r.outside).map(room)}
      <polygon className="plan-walls" points={pts(floor.walls)} />
      {floor.rooms.filter((r) => !r.outside).map(room)}
      {floor.id === 'parter' && <polygon className="plan-door" points={pts(rect(s))} />}
      {floor.doors.map((d) => (
        <polygon className="plan-door" key={d.join()} points={pts(rect(d))} />
      ))}
      {floor.windows.map((w) => (
        <polygon className="plan-window" key={w.join()} points={pts(rect(w))} />
      ))}
      {floor.posts.map((p) => (
        <polygon className="plan-walls" key={p.join()} points={pts(rect(p))} />
      ))}
      <g className="plan-stairs">
        {treads.map((y) => (
          <polyline key={y} points={pts([[s[0], y], [s[2], y]])} />
        ))}
        <polyline points={pts([[split, treads[0]!], [split, treads[6]!]])} />
      </g>
    </svg>
  )
}

/** Both floors with their rooms. With `lists`, every room also stands in a table that lights up on the plan. */
export const Plan: React.FC<{ lists?: boolean; originals?: Media[] }> = ({ lists, originals }) => {
  const [on, set] = useState<string | null>(null)
  return (
    <>
      <div className={lists ? 'plan plan-lists' : 'plan'}>
        {FLOORS.map((f) => (
          <div className="plan-floor" key={f.id}>
            <h3>{f.title}</h3>
            <Drawing floor={f} on={on} set={set} />
            {lists && (
              <table className="rooms" onPointerLeave={() => set(null)}>
                <caption>Înălțimea camerelor: {f.height}</caption>
                <thead className="sr">
                  <tr>
                    <th scope="col">Încăpere</th>
                    <th scope="col">Suprafață utilă</th>
                  </tr>
                </thead>
                <tbody>
                  {f.rooms.map((r) => (
                    <tr data-on={on === r.id || undefined} key={r.id} onPointerEnter={() => set(r.id)}>
                      <th scope="row">{r.name === 'CT' ? 'Cameră tehnică (CT)' : r.name}</th>
                      <td>{r.area} m²</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ))}
      </div>
      <p className="plan-unit-note">Suprafețele de pe plan sunt în m².</p>
      {originals && (
        <div className="plan-originals">
          <h3>Planurile cu toate cotele</h3>
          <Photos captions images={originals} plans />
        </div>
      )}
    </>
  )
}
