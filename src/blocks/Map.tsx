import React from 'react'
import { A } from '@/components/Md'
import type { Action } from '@/types'
import { Section } from './Section'

/** Street map around Str. Secerei, drawn from OpenStreetMap data (public/harta.svg). The names are set here, in the site's font. */
export const Map: React.FC<{ id?: string; title: string; text: string; link: Action }> = ({ id, title, text, link }) => (
  <Section id={id} intro={[text]} title={title} tone="pale">
    <figure className="map">
      <div>
        <svg aria-label="Hartă: Strada Secerei, între Bulevardul 1 Decembrie 1918 și Bulevardul Pandurilor, cu nr. 32 marcat" role="img" viewBox="0 0 1200 790">
          <image height="790" href="/harta.svg" width="1200" />
          <text transform="translate(330 205)">Bulevardul 1 Decembrie 1918</text>
          <text transform="translate(642 692) rotate(3)">Bulevardul Pandurilor</text>
          <text transform="translate(288 440) rotate(-85)">Str. Budai Nagy Antal</text>
          <text className="map-street" transform="translate(630 288) rotate(79.5)">Str. Secerei</text>
          <circle cx="608" cy="445" r="15" />
          <g transform="translate(422 414)">
            <rect height="62" rx="4" width="160" />
            <path d="M159 20 174 31 159 42Z" />
            <text className="map-pin" x="18" y="41">
              Secerei 32
            </text>
          </g>
        </svg>
      </div>
      <figcaption>
        <A href={link.href}>{link.label}</A>. Date hartă: contribuitorii OpenStreetMap.
      </figcaption>
    </figure>
  </Section>
)
