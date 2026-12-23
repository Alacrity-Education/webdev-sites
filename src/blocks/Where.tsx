import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Sketch of the streets around the office, after OpenStreetMap. Not to scale. */
export const Where: React.FC<SectionProps & { address: string; map: string }> = ({ address, map, ...section }) => (
  <Section {...section}>
    <figure className="where">
      <svg aria-label={`Schiță: ${address}, lângă intersecția Șos. Mihai Bravu cu Bd. Camil Ressu`} role="img" viewBox="180 0 1000 780">
        <path className="where-small" d="M100 0L540 170M250 300l150 45 320 100M750 380l250 30 200-20M250 300L100 200M400 345v150M640 610l340 240" />
        <path className="where-main" d="M410-20l130 190 260 120 200 45 330 100M842-20L805 280l-90 160-75 170-80 90L330 870M100 190l160 250 95 105 195 145 100 180" />
        <path className="where-ours" d="M694 245l-62 140" />
        <circle cx="660" cy="388" r="19" />
        <g className="where-names">
          <text transform="translate(853 338) rotate(13)">Bd. Camil Ressu</text>
          <text transform="translate(766 262) rotate(-83)">Șos. Mihai Bravu</text>
          <text transform="translate(420 90) rotate(56)">Bd. Burebista</text>
          <text transform="translate(330 566) rotate(38)">Calea Vitan</text>
          <text transform="translate(225 84) rotate(21)">Calea Dudești</text>
          <text transform="translate(385 390) rotate(17)">Str. Agatha Bârsescu</text>
        </g>
      </svg>
      <figcaption>
        {joined(address)}. Schiță, nu la scară. <A href={map}>Vedeți punctul pe OpenStreetMap</A>. Datele hărții: © contribuitorii OpenStreetMap.
      </figcaption>
    </figure>
  </Section>
)
