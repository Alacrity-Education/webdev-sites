import React from 'react'
import type { MapText } from '@/types'

/**
 * public/harta.svg, 2000 by 900: the sea has the colour of the section behind it, so the text stands on
 * the Atlantic. Borders: Natural Earth, public domain. The names are HTML, so they stay readable on phones.
 */
const AT: Record<keyof MapText['labels'], [x: number, y: number]> = {
  be: [1207.3, 361.6],
  fr: [1165.3, 451.8],
  it: [1352.8, 585.9],
  si: [1358.9, 474.3],
  oradea: [1470.1, 444.2],
}

export const EuropeMap: React.FC<Pick<MapText, 'alt' | 'labels'>> = ({ alt, labels }) => (
  <div className="map">
    <div className="map-art">
      <img alt={alt} height="900" src="/harta.svg" width="2000" />
      {Object.entries(AT).map(([k, [x, y]]) => (
        <span aria-hidden="true" className={`map-${k}`} key={k} style={{ left: `${x / 20}%`, top: `${y / 9}%` }}>
          {labels[k as keyof typeof AT]}
        </span>
      ))}
    </div>
  </div>
)
