import React from 'react'
import { say, type Lang } from '@/lib/i18n'
import type { Site, Texts } from '@/types'
import { CallButton, joined } from './Text'

/** The five delivery zones with their minimum order, as published. */
export const Delivery: React.FC<{ site: Site; t: Texts; lang: Lang }> = ({ site, t, lang }) => (
  <section className="band pale" id="livrare">
    <div className="wrap">
      <h2>{t.delivery.title}</h2>
      <ul className="zones">
        {site.zones.map((z, i) => (
          <li key={z.min}>
            <h3>
              {t.delivery.zone} {i + 1}
            </h3>
            <p className="places">{z.places.map((p) => say(p, lang)).join(', ')}</p>
            <p className="zone-min">
              <span>{t.delivery.min}</span>{' '}
              <strong>
                {z.min}
                {' '}
                {t.ui.lei}
              </strong>
            </p>
          </li>
        ))}
      </ul>
      <div className="zones-after">
        <p>{joined(t.delivery.fee)}</p>
        <p>{joined(t.delivery.other)}</p>
        <p className="small">{joined(t.delivery.note)}</p>
        <CallButton site={site} t={t} />
      </div>
    </div>
  </section>
)
