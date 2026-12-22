import React from 'react'

import { getFooter, type Phone } from '@/components/site/content'
import { A, Buttons, type Common, Missing, nb, type Piece, Pieces, Section } from '@/components/site/ui'

const Tel: React.FC<{ phone: Phone }> = ({ phone }) => (
  <a className="tel" href={phone.href}>
    {nb(phone.number)}
  </a>
)

const Lines: React.FC<{ lines: string[] }> = ({ lines }) =>
  lines.map((l) => (
    <React.Fragment key={l}>
      {nb(l)}
      <br />
    </React.Fragment>
  ))

/** Phones, e-mail and address, from footer.json. `full` adds the guest house, the company and social pages. */
export const Contact: React.FC<Common & { full?: boolean }> = async ({ full, ...rest }) => {
  const { contact } = await getFooter()
  return (
    <Section {...rest}>
      <dl className="contact">
        {[contact.reception, contact.restaurant, contact.groups].map((p) => (
          <div key={p.number}>
            <dt>{p.use}</dt>
            <dd>
              <Tel phone={p} />
            </dd>
          </div>
        ))}
        <div>
          <dt>E-mail pentru rezervări</dt>
          <dd>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </dd>
        </div>
        <div>
          <dt>{full ? 'Adresa hotelului' : 'Adresa'}</dt>
          <dd>
            <Lines lines={contact.address} />
          </dd>
        </div>
        {full && (
          <>
            <div>
              <dt>Adresa pensiunii</dt>
              <dd>{nb(`${contact.guesthouse}, vizavi de hotel`)}</dd>
            </div>
            <div>
              <dt>Date firmă</dt>
              <dd>
                <Lines lines={contact.company} />
              </dd>
            </div>
            <div>
              <dt>Cont bancar</dt>
              <dd>
                <span className="iban">{contact.iban}</span>
                <br />
                {contact.bank}
              </dd>
            </div>
            <div>
              <dt>Rețele sociale</dt>
              <dd>
                {contact.social.map((s) => (
                  <React.Fragment key={s.href}>
                    <A href={s.href}>{s.label}</A>
                    <br />
                  </React.Fragment>
                ))}
              </dd>
            </div>
          </>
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
            aria-label="Hartă: complexul Casa Românească este pe DN7, lângă Olt, la nord-vest de Mănăstirea Cozia."
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/harta.svg" alt="" width={900} height={722} loading="lazy" />
            <span className="map__label map__label--here">Casa Românească</span>
            <span className="map__label map__label--monastery">Mănăstirea Cozia</span>
            <span className="map__label map__label--road">DN7</span>
            <span className="map__label map__label--river">Olt</span>
          </div>
          <figcaption>
            Date hartă: © contribuitorii{' '}
            <A href="https://www.openstreetmap.org/copyright">OpenStreetMap</A>
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}
