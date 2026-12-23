'use client'
import React from 'react'
import { tight } from '@/site/strings'
import type { Action, Media } from '@/types'
import { useViewer } from './Photos'
import { Picture } from './Picture'

export type Unit = { name: string; cells: string[]; plan?: Media; pdf?: string }
export type FloorItem = { id: string; title: string; text: string; plan?: Media; units?: Unit[]; actions?: Action[] }

/** One level: its plan and, where it has several units, their areas and drawings. */
export const FloorPlan: React.FC<{ floor: FloorItem & { plan: Media }; head?: string[] }> = ({ floor: { plan, units }, head = [] }) => {
  const drawn = units?.filter((u) => u.plan) ?? []
  const viewer = useViewer([plan, ...drawn.map((u) => u.plan!)])
  const cols = head.slice(1, -1)
  return (
    <div className={units ? 'floor-grid' : 'floor-grid floor-grid-one'}>
      <a className="floor-plan" href={plan.url} onClick={viewer.open(0)}>
        <Picture media={plan} small />
        <span className="plan-open">Măriți planul</span>
      </a>
      {units && (
        <table className="stackable">
          <thead>
            <tr>
              {head.map((h, i) =>
                // No terrace on these levels: no empty column.
                i > 0 && i <= cols.length && units.every((u) => !u.cells[i - 1]) ? null : (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {units.map((u) => (
              <tr key={u.name}>
                <th scope="row">{tight(u.name)}</th>
                {u.cells.map((c, i) => (
                  <td data-label={cols[i]} key={cols[i]}>
                    {tight(c)}
                  </td>
                ))}
                <td data-label={head.at(-1)}>
                  {u.plan ? (
                    <a href={u.plan.url} onClick={viewer.open(1 + drawn.indexOf(u))}>
                      Schiță<span className="sr">, {u.name}</span>
                    </a>
                  ) : (
                    <span>
                      –<span className="sr"> fără schiță</span>
                    </span>
                  )}
                  {u.pdf && (
                    <>
                      {' '}
                      <a href={u.pdf}>
                        PDF<span className="sr">, {u.name}, pe alt site</span>
                      </a>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {viewer.dialog}
    </div>
  )
}
