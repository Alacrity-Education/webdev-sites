import React from 'react'

import { getFooter, type Phone } from '@/components/site/content'
import { Buttons, type Common, Missing, nb, Section } from '@/components/site/ui'

const Tel: React.FC<{ phone: Phone }> = ({ phone }) => (
  <a className="tel" href={phone.href}>
    {nb(phone.number)}
  </a>
)

/** Phones, hours and address. From footer.json, so the details are written once. */
export const Contact: React.FC<Common & { full?: boolean }> = async ({ full, ...rest }) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <dl className="contact">
        <div>
          <dt>{contact.riding.use}</dt>
          <dd>
            <Tel phone={contact.riding} />
            <br />
            <Tel phone={contact.reception} />
          </dd>
        </div>
        <div>
          <dt>{contact.stay.use}</dt>
          <dd>
            <Tel phone={contact.stay} />
          </dd>
        </div>
        <div>
          <dt>Program</dt>
          <dd>
            {contact.hours.map((h) => (
              <React.Fragment key={h.label}>
                {h.label}: <span className="nowrap">{h.value}</span>
                <br />
              </React.Fragment>
            ))}
            <span className="small">{nb(contact.hoursNote)}</span>
          </dd>
        </div>
        <div>
          <dt>Adresă</dt>
          <dd>
            <address>
              {contact.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
            </address>
          </dd>
        </div>
        {full && (
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
        )}
        {full && (
          <div>
            <dt>Societatea</dt>
            <dd>{contact.company}</dd>
          </div>
        )}
      </dl>
    </Section>
  )
}

/** A map drawn from OpenStreetMap (public/harta.svg). The labels are HTML, so they stay readable on phones. */
export const MapBlock: React.FC<Common> = async ({ heading, lead, missing, ...rest }) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <div className="split">
        <div>
          {heading && <h2 className="heading">{nb(heading)}</h2>}
          {lead && <p>{nb(lead)}</p>}
          <Buttons links={contact.maps} line />
          <Missing text={missing} />
        </div>
        <figure>
          <div
            className="map__box"
            role="img"
            aria-label="Hartă: centrul se află unde strada Mioriței se desprinde din strada Poiana Soarelui (DN1E), la nord de centrul stațiunii, pe drumul dinspre Brașov."
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/harta.svg" alt="" width={800} height={640} loading="lazy" />
            <span className="map__pin" />
            <span className="map__label map__label--here">Centrul de Echitație</span>
            <span className="map__label map__label--north">↑ Brașov</span>
            <span className="map__label map__label--west">← Râșnov</span>
            <span className="map__label map__label--town">Poiana Brașov</span>
            <span className="map__label map__label--road">DN1E</span>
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
