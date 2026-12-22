import type { ReactNode } from 'react'

import type { ImageName } from '@content/images'
import { href, type Lang, type PageKey } from '@/site/routes'
import { t } from '@/site/strings'

import { Photo } from './Photo'

/** Text with one photo beside it; the photo comes second in the document. */
export const Duo = ({ image, lang, children, eager }: { image: ImageName; lang: Lang; children: ReactNode; eager?: boolean }) => (
  <div className="duo">
    <div>{children}</div>
    <Photo name={image} lang={lang} eager={eager} sizes="(min-width: 900px) 40rem, 100vw" />
  </div>
)

export function PageHead({ title, lead, lang, image, trail, titleLang }: {
  title: string; lead?: ReactNode; lang: Lang; image?: ImageName; trail?: PageKey; titleLang?: string
}) {
  const text = (
    <>
      {trail && <p className="trail"><a href={href(trail, lang)}>{t(lang).nav[trail]}</a></p>}
      <h1 lang={titleLang}>{title}</h1>
      {lead && <div className="lead">{lead}</div>}
    </>
  )
  return <header className="page-head"><div className="wrap">{image ? <Duo image={image} lang={lang} eager>{text}</Duo> : text}</div></header>
}

/** Marks something the official pages do not say. Every one of these is listed in the findings file. */
export const Placeholder = ({ children }: { children: ReactNode }) => <p className="placeholder">{children}</p>

export const Ext = ({ to, lang, children, className, hl }: { to: string; lang: Lang; children: ReactNode; className?: string; hl?: string }) => (
  <a href={to} rel="noopener" className={className} lang={hl}>{children}<span aria-hidden="true">{' ↗'}</span><span className="sr"> {t(lang).external}</span></a>
)

/** The one card: picture, small line, title, text. */
export const Card = ({ to, title, titleLang, meta, children, image, as: H = 'h3' }: {
  to: string; title: string; titleLang?: string; meta?: ReactNode; children?: ReactNode; image?: ReactNode; as?: 'h2' | 'h3'
}) => (
  <li className="card">
    {image}
    <div className="card-body">
      {meta && <p className="card-meta">{meta}</p>}
      <H><a className="card-link" href={to} lang={titleLang}>{title}</a></H>
      {children}
    </div>
  </li>
)
