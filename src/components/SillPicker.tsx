'use client'
import React, { useState } from 'react'
import type { Colour, Depth } from '@/blocks/Sills'
import { SillRooms, sillPath } from './SillDrawing'

type Props = { depths: Depth[]; colours: Colour[]; email: string; phone: { label: string; href: string } }

export const SillPicker: React.FC<Props> = ({ depths, colours, email, phone }) => {
  const [depth, setDepth] = useState(depths[2]!)
  const [colour, setColour] = useState(colours[0]!)
  const what = `Glaf Duma-Board, lățime ${depth.mm} mm (cod ${depth.code}), culoare ${colour.name.toLowerCase()} (cod ${colour.code})`
  const mail = `mailto:${email}?subject=${encodeURIComponent('Cerere de ofertă: glafuri Duma-Board')}&body=${encodeURIComponent(
    `Bună ziua,\n\nVă rog să îmi trimiteți o ofertă pentru:\n${what}\nLungime și număr de bucăți: \n\nFirma: \nTelefon: \n`,
  )}`
  return (
    <div className="picker">
      <fieldset className="depths">
        <legend>Lățimea</legend>
        {depths.map((d) => (
          <label key={d.code}>
            <input checked={d === depth} name="latime" onChange={() => setDepth(d)} type="radio" />
            <span className="depth-label">
              <strong>{d.mm}&nbsp;mm</strong> <span>cod&nbsp;{d.code}</span>
            </span>
            <svg aria-hidden="true" viewBox="-3 -3 406 52">
              <path className="sill-body" d={sillPath(d.mm)} style={d === depth ? { fill: 'var(--orange)' } : undefined} />
              <SillRooms depth={d.mm} />
            </svg>
          </label>
        ))}
      </fieldset>
      <div className="picker-side">
        <fieldset className="colours">
          <legend>Culoarea</legend>
          {colours.map((c) => (
            <label key={c.code}>
              <input checked={c === colour} name="culoare" onChange={() => setColour(c)} type="radio" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" height={c.image.height} src={c.image.url} width={c.image.width} />
              <span>
                <strong>{c.name}</strong> <span>cod&nbsp;{c.code}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="picked">
          <p aria-live="polite">
            <strong>{depth.mm}&nbsp;mm, {colour.name.toLowerCase()}</strong>
            <span>
              Codurile {depth.code} și {colour.code}
            </span>
          </p>
          <p className="actions">
            <a className="btn" href={mail}>
              Cereți ofertă pe e-mail
            </a>
            <a className="btn btn-line" href={phone.href}>
              {phone.label}
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
