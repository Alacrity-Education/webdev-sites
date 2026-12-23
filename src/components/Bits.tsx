import type { ReactNode } from 'react'

import { EMAIL, PHONE } from '@content/company'
import type { Photo } from '@content/photos'
import { T } from '@content/text'
import type { Lang } from '@/lib/i18n'

export const telHref = (n: string) => `tel:${n.replaceAll(' ', '')}`
export const Tel = ({ n = PHONE }: { n?: string }) => <a className="tel" href={telHref(n)}>{n.replaceAll(' ', ' ')}</a>
export const Mail = () => <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>

export const CallButton = ({ lang }: { lang: Lang }) => (
  <a className="btn" href={telHref(PHONE)}>{T[lang].call} <span className="tel">{PHONE.replaceAll(' ', ' ')}</span></a>
)

/** Something the company still has to supply. */
export const Gap = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <p className="gap"><strong>{T[lang].gap}</strong> {children}</p>
)

export const Picture = ({ photo, lang, sizes, eager }: { photo: Photo; lang: Lang; sizes?: string; eager?: boolean }) => (
  <img
    src={photo.url}
    srcSet={photo.srcSet}
    sizes={photo.srcSet && sizes}
    width={photo.width}
    height={photo.height}
    alt={T[lang].photoAlt(photo.name, T[lang].colours[photo.colour], photo.plate)}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
  />
)

/** A link that leaves the site. */
export const Out = ({ href, lang, children }: { href: string; lang: Lang; children: ReactNode }) => (
  <a href={href}>{children}<span aria-hidden="true">&nbsp;↗</span><span className="sr"> ({T[lang].menu.external})</span></a>
)

export const Head = ({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) => (
  <div className="wrap head">
    <h1>{title}</h1>
    <p className="lead">{lead}</p>
    {children}
  </div>
)

/** Label and value pairs. */
export const Facts = ({ rows }: { rows: [string, ReactNode][] }) => (
  <dl className="facts">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
)
