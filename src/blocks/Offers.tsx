import React from 'react'
import { OfferCards, OfferDates, OfferNote } from '@/components/OfferStatus'
import { Buttons, Picture, Section, type SectionProps, Text } from '@/components/ui'
import { getOffer, getSite } from '@/data/site'
import { day, UI } from '@/i18n'
import type { Lang } from '@/types'
import { tel } from '@/utilities/site'

type Props = SectionProps & { lang: Lang }

/** The dated offers in content/globals/offer.json, as cards. `page` is the address of the page with the details. */
export const Offers = async ({ page, source, lang, ...section }: Props & { page: string; source: string }) => {
  const { offers } = await getOffer(lang)
  return (
    <Section lang={lang} {...section}>
      <OfferCards
        offers={offers.map(({ id, title, from, to, fixed, due, price, per, summary }) => ({
          id, title, from, to, fixed, due, price, per, summary, href: `${page}#${id}`,
        }))}
      />
      <p className="small offers-source">
        <Text lang={lang}>{source}</Text>
      </p>
    </Section>
  )
}

/** Everything the published document says about one offer. */
export const OfferDetails = async ({ offer: id, lang, tone }: Props & { offer: string }) => {
  const o = (await getOffer(lang)).offers.find((x) => x.id === id)
  if (!o) throw new Error(`content: no offer "${id}" in globals/offer.json`)
  const site = await getSite(lang)
  const { number } = site.phones[site.headerPhone]!
  return (
    <Section id={o.id} lang={lang} tone={tone}>
      <div className="offer">
        <div className="offer-main">
          <h2>{o.title}</h2>
          <OfferDates offer={o} />
          <p className="offer-price">
            <strong>{o.price}</strong> {o.per}
          </p>
          <p>{o.summary}</p>
          <OfferNote offer={o} />
          <Buttons
            actions={[
              { label: `${UI[lang].call} ${number}`, href: tel(number) },
              { label: 'Documentul ofertei (PDF)', href: o.pdf },
            ]}
            lang={lang}
          />
          <p className="small">
            Sursa: documentul publicat pe perlabucovinei.ro, {o.published}, citit la {day(site.checked)}.
          </p>
          <Picture media={o.image} />
        </div>
        <div>
          {o.program && (
            <>
              <h3>Programul</h3>
              <dl className="program">
                {o.program.map((d) => (
                  <div key={d.date}>
                    <dt>{d.date}</dt>
                    <dd>
                      <ul className="marks">
                        {d.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          <h3>{o.program ? 'Tarife și condiții' : 'Ce cuprinde'}</h3>
          <dl className="terms">
            {o.details.map((d) => (
              <div key={d.term}>
                <dt>{d.term}</dt>
                <dd>{d.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
