import Link from 'next/link'
import React from 'react'
import { company, texts } from '@/data/site'
import type { Lang, Media } from '@/types'

/** A link. Addresses on other sites get an arrow and a hidden note. */
export const A: React.FC<{ href: string; lang: Lang; className?: string; label?: string; children: React.ReactNode }> = ({ href, lang, className, label, children }) =>
  href.startsWith('/') ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a aria-label={label} className={className} href={href}>
      {children}
      {/^https?:/.test(href) && (
        <>
          <span aria-hidden="true">{'\u2060\u00a0↗'}</span>
          <span className="sr"> ({texts.ui.external[lang]})</span>
        </>
      )}
    </a>
  )

export const Photo: React.FC<{ photo: Media; lang: Lang; eager?: boolean }> = ({ photo, lang, eager }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={lang === 'ro' ? photo.alt : photo.altEn} decoding="async" height={photo.height} loading={eager ? undefined : 'lazy'} src={photo.url} width={photo.width} />
)

/** An e-mail that already lists what the firm needs to know. */
export const mailto = (lang: Lang, subject: string, about?: string, fields: string[] = texts.mail.fields[lang]) =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    [texts.mail.hello[lang], '', ...(about ? [texts.mail.want[lang], about, ''] : []), ...fields.map((f) => `${f}: `)].join('\r\n'),
  )}`

export const ContactButtons: React.FC<{ lang: Lang; mail: string }> = ({ lang, mail }) => (
  <p className="actions">
    <a className="btn" href={company.tel}>
      {texts.ui.call[lang]}
    </a>
    <a className="btn btn-line" href={mail}>
      {texts.ui.write[lang]}
    </a>
  </p>
)

export const Facts: React.FC<{ lang: Lang }> = ({ lang }) => {
  const c = texts.contact
  return (
    <dl className="facts">
      <div>
        <dt>{c.firm[lang]}</dt>
        <dd>{company.name}</dd>
      </div>
      <div>
        <dt>{c.phone[lang]}</dt>
        <dd>
          <a href={company.tel}>{lang === 'ro' ? company.phone : company.phoneIntl}</a>
        </dd>
      </div>
      <div>
        <dt>{c.email[lang]}</dt>
        <dd>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </dd>
      </div>
      <div>
        <dt>{c.address[lang]}</dt>
        <dd>
          {company.address[lang]}
          <br />
          <A href={company.map} lang={lang}>
            {c.map[lang]}
          </A>
        </dd>
      </div>
    </dl>
  )
}
