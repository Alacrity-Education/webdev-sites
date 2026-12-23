import React from 'react'
import { Img } from '@/components/Img'
import { Buttons } from '@/components/Md'
import { getCompany } from '@/data/site'
import type { Media } from '@/types'
import { tel } from '@/utilities/siteMetadata'
import { Section } from './Section'

/** The offer for contracts signed in December 2026. The script in layout.tsx hides it from 1 January 2027. */
export async function Offer({ image, more }: { image: Media; more?: boolean }) {
  const { phone } = await getCompany()
  return (
    <div className="offer-on">
      <Section pale>
        <div className="split split-photo">
          <div className="stack">
            {more ? (
              <>
                <h2>Preț din 2026, montaj în 2027</h2>
                <p className="lead">Valabil pentru contractele încheiate în decembrie 2026.</p>
              </>
            ) : (
              <h2>Pentru contractele încheiate în decembrie 2026</h2>
            )}
            <p>
              Prețul stabilit la semnare rămâne valabil pentru lucrarea aleasă, cu montaj în sezonul 2027. Montajele pot
              începe cel mai devreme în martie, în funcție de condițiile meteorologice.
            </p>
            <Buttons
              actions={[
                { label: `Sunați: ${phone}`, href: tel(phone) },
                ...(more ? [{ label: 'Detalii despre ofertă', href: '/oferte-idei/pret-2026-montaj-2027' }] : []),
              ]}
            />
          </div>
          <Img m={image} />
        </div>
      </Section>
    </div>
  )
}

/** Takes the place of the offer on its own page once it has ended. */
export async function OfferEnded() {
  const { phone } = await getCompany()
  return (
    <div className="offer-over">
      <Section pale>
        <div className="prose stack">
          <h2>Oferta s-a încheiat la 31 decembrie 2026</h2>
          <p>Pentru prețurile și termenele de acum, sunați-ne.</p>
          <Buttons actions={[{ label: `Sunați: ${phone}`, href: tel(phone) }]} />
        </div>
      </Section>
    </div>
  )
}
