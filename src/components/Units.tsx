'use client'
import React, { useState } from 'react'
import { tight } from '@/site/strings'
import type { Media } from '@/types'
import { useViewer } from './Photos'
import { Picture } from './Picture'

type Unit = { name: string; rooms: string; built: string; usable: string; price: string; key: Media; plan: Media }
export type Level = { title: string; units: Unit[] }

/** One level: its plan with the chosen flat marked, and the flats beside it. Each opens its own plan. */
const LevelPlan: React.FC<{ level: Level; open: (m: Media) => (e: React.MouseEvent) => void }> = ({ level, open }) => {
  const [at, setAt] = useState(0)
  const shown = level.units[at]!
  return (
    <li className="level">
      <h3>{level.title}</h3>
      <div className="level-key">
        <Picture media={shown.key} />
      </div>
      <ul className="units">
        {level.units.map((u, i) => (
          <li data-on={i === at || undefined} key={u.name} onFocus={() => setAt(i)} onPointerEnter={() => setAt(i)}>
            <p className="unit-name">
              <strong>{u.name}</strong> {tight(u.rooms)}
            </p>
            <dl>
              <div>
                <dt>Construit</dt>
                <dd>{tight(u.built)}</dd>
              </div>
              <div>
                <dt>Util</dt>
                <dd>{tight(u.usable)}</dd>
              </div>
              <div>
                <dt>Preț pe m² construit, 2017</dt>
                <dd>{tight(u.price)}</dd>
              </div>
            </dl>
            <a className="unit-plan" href={u.plan.url} onClick={open(u.plan)}>
              Planul cu dimensiuni<span className="sr"> al apartamentului {u.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </li>
  )
}

export const Units: React.FC<{ levels: Level[] }> = ({ levels }) => {
  const plans = levels.flatMap((l) => l.units.map((u) => u.plan))
  const viewer = useViewer(plans)
  return (
    <>
      <ul className="levels">
        {levels.map((l) => (
          <LevelPlan key={l.title} level={l} open={(m) => viewer.open(plans.indexOf(m))} />
        ))}
      </ul>
      {viewer.dialog}
    </>
  )
}
