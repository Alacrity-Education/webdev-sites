'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { Choice } from './Choice'
import { HALF_ROUND, Profile } from './Profile'

/** `codes`: for each width, the half-round gutter's codes and how many kinds of parts have a code. */
export type Material = { id: string; label: string; href: string; codes: Record<number, { gutter: { l: string; code: string }[]; parts: number }> }

/** Home page: gutter profiles at one scale. The visitor picks the one on the roof and the material, then goes to the parts. */
export function WidthPicker({ materials }: { materials: Material[] }) {
  const [id, setId] = useState(materials[0]!.id)
  const [width, setWidth] = useState(33)
  const m = materials.find((x) => x.id === id)!
  const widths = Object.keys(HALF_ROUND).map(Number)
  const pick = m.codes[width]
  return (
    <div className="picker">
      <Choice legend="Material" onChange={setId} options={materials.map((x) => ({ value: x.id, label: x.label }))} value={id} />
      <Choice
        className="choice-profiles"
        legend="Lățimea desfășurată a tablei"
        onChange={setWidth}
        options={widths.map((v) => ({
          value: v,
          label: (
            <>
              <Profile size={v} />
              <b>{v} cm</b>
              <small>deschidere {HALF_ROUND[v]!.d2} mm</small>
            </>
          ),
        }))}
        value={width}
      />
      <div aria-live="polite" className="picker-result">
        {pick ? (
          <>
            <p>
              <span>Jgheab semirotund, {m.label.toLowerCase()}, {width} cm</span>
              {pick.gutter.map((g) => (
                <span className="picker-code" key={g.code}>
                  {g.l && `${g.l}: `}
                  <b>cod {g.code}</b>
                </span>
              ))}
            </p>
            <Link className="btn" href={`${m.href}?latime=${width}#piese`}>
              {pick.parts} {pick.parts > 19 ? 'de ' : ''}piese pentru {width} cm
            </Link>
          </>
        ) : (
          <>
            <p>
              <span>
                Jgheab semirotund, {m.label.toLowerCase()}, {width} cm: fără cod în lista noastră. Întrebați la telefon.
              </span>
            </p>
            <Link className="btn" href={`${m.href}#piese`}>
              Toate piesele
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
