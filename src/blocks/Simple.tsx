import React from 'react'
import { Photos } from '@/components/Photos'
import { A, Buttons, Mails, Phones, Picture, Section, type SectionProps, Text } from '@/components/ui'
import { getSite } from '@/data/site'
import { UI } from '@/i18n'
import type { Action, Lang, Media } from '@/types'

type Props = SectionProps & { lang: Lang }

/** Text beside a photo. */
export const Split = ({
  title,
  body,
  image,
  flip,
  source,
  actions,
  lang,
  ...section
}: Props & { body: string[]; image: Media; flip?: boolean; source?: string; actions?: Action[] }) => (
  <Section lang={lang} {...section}>
    <div className={flip ? 'split flip' : 'split'}>
      <div className="split-text">
        {title && <h2>{title}</h2>}
        {body.map((p) => (
          <p key={p}>
            <Text lang={lang}>{p}</Text>
          </p>
        ))}
        {source && (
          <p className="small">
            <Text lang={lang}>{source}</Text>
          </p>
        )}
        <Buttons actions={actions} lang={lang} />
      </div>
      <Picture media={image} sizes="(min-width: 75rem) 38rem, (min-width: 52rem) 52vw, 92vw" />
    </div>
  </Section>
)

export const Gallery = ({ images, actions, lang, ...section }: Props & { images: Media[]; actions?: Action[] }) => (
  <Section lang={lang} {...section}>
    <Photos images={images} lang={lang} />
    <Buttons actions={actions} lang={lang} />
  </Section>
)

/** The organisation's own map beside the address. */
export const Location = async ({ image, body, source, lang, ...section }: Props & { image: Media; body: string[]; source: string }) => {
  const site = await getSite(lang)
  const t = UI[lang]
  return (
    <Section lang={lang} {...section}>
      <div className="split flip location">
        <div className="split-text">
          <address>
            {site.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="small">
            <Text lang={lang}>{source}</Text>
          </p>
          <Buttons
            actions={[
              { label: t.mapLink, href: site.mapUrl },
              { label: t.bigMap, href: image.url },
            ]}
            lang={lang}
          />
        </div>
        <a className="map" href={image.url}>
          <Picture media={image} />
          <span className="sr"> ({t.photo})</span>
        </a>
      </div>
    </Section>
  )
}

/** The ways to reach the house. There is no form of ours. */
export const Contact = async ({ image, booking, lang, ...section }: Props & { image: Media; booking: { title: string; body: string[] } }) => {
  const site = await getSite(lang)
  const t = UI[lang]
  return (
    <Section lang={lang} {...section}>
      <div className="split contact">
        <div className="split-text">
          <h2>{t.phones}</h2>
          <Phones phones={site.phones} />
          <h2>{t.email}</h2>
          <Mails emails={site.emails} />
          <h2>{t.address}</h2>
          <address>
            {site.address.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <p>
            <A href={site.mapUrl} lang={lang}>
              {t.mapLink}
            </A>
          </p>
          <h2>{t.fax}</h2>
          <p>
            <span className="nowrap">{site.fax}</span>{' '}
            <span className="small">
              <Text lang={lang}>{site.faxNote}</Text>
            </span>
          </p>
        </div>
        <div className="contact-side">
          <Picture media={image} sizes="(min-width: 75rem) 38rem, (min-width: 52rem) 52vw, 92vw" />
          <h2>{booking.title}</h2>
          {booking.body.map((p) => (
            <p key={p}>
              <Text lang={lang}>{p}</Text>
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}

/** Something the organisation still has to supply. */
export const Gap = ({ text, tone, lang }: { text: string; tone?: 'tint'; lang: Lang }) => (
  <div className={tone === 'tint' ? 'gap-band tint' : 'gap-band'}>
    <div className="wrap">
      <p className="gap">
        <strong>{UI[lang].gap}</strong> <Text lang={lang}>{text}</Text>
      </p>
    </div>
  </div>
)
