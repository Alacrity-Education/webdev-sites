import React from 'react'

import { getFooter, type Phone } from '@/components/site/content'
import { Buttons, type Common, Missing, nb, type Piece, Pieces, Section } from '@/components/site/ui'

const Tel: React.FC<{ phone: Phone }> = ({ phone }) => (
  <a className="tel" href={phone.href}>
    {nb(phone.number)}
  </a>
)

/** Phones, e-mail and place, from footer.json. `ski` keeps only the numbers given for the slope. */
export const Contact: React.FC<Common & { full?: boolean; ski?: boolean }> = async ({ full, ski, ...rest }) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <dl className="contact">
        <div>
          <dt>{contact.mobile.use}</dt>
          <dd>
            <Tel phone={contact.mobile} />
            {!ski && (
              <>
                <br />
                <Tel phone={contact.mobile2} />
              </>
            )}
          </dd>
        </div>
        <div>
          <dt>{contact.phone.use}</dt>
          <dd>
            <Tel phone={contact.phone} />
          </dd>
        </div>
        {!ski && (
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
        )}
        {full && (
          <div>
            <dt>Unde suntem</dt>
            <dd>
              {contact.place.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
              <a href="/localizare">Vedeți harta</a>
            </dd>
          </div>
        )}
      </dl>
    </Section>
  )
}

/** A map drawn from OpenStreetMap (public/harta.svg). The labels are HTML, so they stay readable on phones. */
export const MapBlock: React.FC<Common & { body: Piece[] }> = async ({ heading, body, missing, ...rest }) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <div className="split">
        <div>
          {heading && <h2 className="heading">{nb(heading)}</h2>}
          <div className="prose">
            <Pieces items={body} />
          </div>
          <Buttons links={contact.maps} line />
          <Missing text={missing} />
        </div>
        <figure>
          <div
            className="map__box"
            role="img"
            aria-label="Hartă: Cabana Repaș este la nord-est de orașul Sovata, la capătul de sus al telescaunului."
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/harta.svg" alt="" width={800} height={616} loading="lazy" />
            <span className="map__pin" />
            <span className="map__label map__label--here">Cabana Repaș</span>
            <span className="map__label map__label--lift">Telescaun</span>
            <span className="map__label map__label--town">Sovata</span>
          </div>
          <figcaption>
            Date hartă: © contribuitorii{' '}
            <a href="https://www.openstreetmap.org/copyright" rel="noopener">
              OpenStreetMap<span aria-hidden="true">&nbsp;↗</span>
              <span className="sr-only"> (pe alt site)</span>
            </a>
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}
