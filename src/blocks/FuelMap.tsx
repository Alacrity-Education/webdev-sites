import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { getAirports } from './airport-list'

/** Text beside a map of Romania with the fuel airports. */
export async function FuelMap({ title, text, actions }: { title: string; text: string[]; actions?: Action[] }) {
  const airports = await getAirports()
  return (
    <section className="band tone-pale">
      <div className="wrap split split-map">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          <Buttons actions={actions} />
        </div>
        <div className="map">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={702} loading="lazy" src="/romania.svg" width={1004} />
          <ul aria-label="Airports where we arrange fuel">
            {airports.map((a) => (
              <li className={`pin pin-${a.label}`} key={a.icao} style={{ left: `${a.x}%`, top: `${a.y}%` }}>
                <span>
                  <strong>{a.name}</strong> {a.icao}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
