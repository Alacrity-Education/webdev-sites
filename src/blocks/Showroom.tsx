import React from 'react'
import { A, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getCompany } from '@/data/site'
import type { Media } from '@/types'
import { tel } from '@/utilities/siteMetadata'
import { Section, type SectionProps } from './Section'

/** Where to look and whom to call: address, hours, phones, beside a photo of the showroom. */
export const Showroom = async ({ image, title, note, tone }: SectionProps & { image: Media; note?: string }) => {
  const c = await getCompany()
  return (
    <Section tone={tone}>
      <div className="split split-top">
        <div className="stack">
          <h2>{title}</h2>
          <dl className="facts">
            <div>
              <dt>Adresă</dt>
              <dd>
                {c.street}, {c.detail}, {c.city}
              </dd>
            </div>
            <div>
              <dt>Mobil</dt>
              <dd>
                {c.mobiles.map((p) => (
                  <a className="phone" href={tel(p)} key={p}>
                    {p}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt>Telefon fix</dt>
              <dd>
                <a className="phone" href={tel(c.landline)}>
                  {c.landline}
                </a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </dd>
            </div>
            <div>
              <dt>Program</dt>
              <dd>
                {c.hours.map((h) => (
                  <span className="line" key={h.days}>
                    {h.days}: <span className="nowrap">{h.time}</span>
                  </span>
                ))}
                <strong className="line">Sunați înainte de vizită.</strong>
                <span className="line source">
                  <Md>{c.hoursNote}</Md> (<A href={c.contactPage}>pagina de contact</A>)
                </span>
              </dd>
            </div>
          </dl>
          <p className="actions">
            <a className="btn" href={tel(c.mobiles[0]!)}>
              Sunați {c.mobiles[0]}
            </a>
            <A className="btn btn-line" href={c.map}>
              Căutați adresa pe hartă
            </A>
          </p>
          {note && <p className="source"><Md>{note}</Md></p>}
        </div>
        <Picture className="split-image" media={image} sizes="(min-width: 56rem) 36rem, 100vw" />
      </div>
    </Section>
  )
}
