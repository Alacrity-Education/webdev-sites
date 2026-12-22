import React from 'react'

import { getFooter } from '@/components/site/content'
import { Buttons, type Common, Missing, nb, type Piece, Pieces, Section } from '@/components/site/ui'

/** Phones, e-mails and place, from footer.json. */
export const Contact: React.FC<Common> = async (props) => {
  const { contact } = await getFooter()
  return (
    <Section {...props}>
      <dl className="contact">
        <div>
          <dt>Telefon</dt>
          {contact.phones.map((p) => (
            <dd key={p.number}>
              <a className="tel" href={p.href}>
                {nb(p.number)}
              </a>
            </dd>
          ))}
        </div>
        <div>
          <dt>E-mail, informații și grupuri</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail, Golf Academy</dt>
          <dd>
            <a href={`mailto:${contact.academyEmail}`}>{contact.academyEmail}</a>
          </dd>
        </div>
        <div>
          <dt>Terenul</dt>
          <dd>
            {contact.place.map((l) => (
              <React.Fragment key={l}>
                {nb(l)}
                <br />
              </React.Fragment>
            ))}
            <a href="/contact#harta">Vedeți harta</a>
          </dd>
        </div>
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
            aria-label="Hartă: terenul este lângă Sânpaul, la nord-vest de Cluj-Napoca, aproape de drumul DN1F (E81)."
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/harta.svg" alt="" width={800} height={604} loading="lazy" />
            <span className="map__pin" />
            <span className="map__label map__label--here">Terenul de golf</span>
            <span className="map__label map__label--village">Sânpaul</span>
            <span className="map__label map__label--road">DN1F (E81)</span>
            <span className="map__label map__label--baciu">Baciu</span>
            <span className="map__label map__label--town">Cluj-Napoca</span>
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
