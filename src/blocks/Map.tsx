import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { STRINGS } from '@/strings'
import type { Action, Lang } from '@/types'
import { Section } from './Section'

/** The road map is public/map-odai.svg, drawn from OpenStreetMap; the labels are HTML, so they keep their size on phones. */
export const Map: React.FC<{ title: string; text: string; alt: string; actions: Action[]; lang: Lang }> = ({ title, text, alt, actions, lang }) => (
  <Section title={title} tone="pale">
    <p>{joined(text)}</p>
    <figure className="map">
      <div aria-label={alt} role="img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" height={520} loading="lazy" src="/map-odai.svg" width={1000} />
        <span className="map-label" style={{ left: '64%', top: '32%' }}>Șos. Odăi</span>
        <span className="map-label" style={{ left: '79%', top: '58%' }}>DN1</span>
        <span className="map-pin" style={{ left: '43%', top: '50%' }}>{STRINGS[lang].here}</span>
      </div>
      <figcaption>
        <a href="https://www.openstreetmap.org/copyright">{STRINGS[lang].mapCredit}</a>
      </figcaption>
    </figure>
    <Buttons actions={actions} quiet />
  </Section>
)
