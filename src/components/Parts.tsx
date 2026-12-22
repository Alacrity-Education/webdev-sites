import type { ReactNode } from 'react'

import type { ImageName } from '@/site/images'
import { href, type Lang, type PageKey } from '@/site/routes'
import { t } from '@/site/strings'

import { Photo } from './Photo'

/** Text with one rectangular photo beside it; the photo comes second in the document. */
export const Duo = ({ image, lang, children, eager }: { image: ImageName; lang: Lang; children: ReactNode; eager?: boolean }) => (
  <div className="duo">
    <div>{children}</div>
    <Photo name={image} lang={lang} eager={eager} sizes="(min-width: 900px) 40rem, 100vw" />
  </div>
)

export function PageHead({ title, lead, lang, image, trail }: {
  title: string; lead?: ReactNode; lang: Lang; image?: ImageName; trail?: PageKey
}) {
  const text = (
    <>
      {trail && <p className="trail"><a href={href(trail, lang)}>{t(lang).nav[trail]}</a></p>}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </>
  )
  return (
    <header className="page-head">
      <div className="wrap">{image ? <Duo image={image} lang={lang} eager>{text}</Duo> : text}</div>
    </header>
  )
}

/** Marks something the current site does not say. Every one of these is listed in the findings file. */
export const Placeholder = ({ children }: { children: ReactNode }) => <p className="placeholder">{children}</p>

export const Ext = ({ to, lang, children, className }: { to: string; lang: Lang; children: ReactNode; className?: string }) => (
  <a href={to} rel="noopener" className={className}>{children}<span aria-hidden="true">{'\u00a0↗'}</span><span className="sr"> {t(lang).external}</span></a>
)
