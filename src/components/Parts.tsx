import type { ReactNode } from 'react'

import type { ImageName } from '@/site/images'
import { href, type Lang, type PageKey } from '@/site/routes'
import { t } from '@/site/strings'

import { Photo } from './Photo'

export function PageHead({ title, lead, lang, image, trail }: {
  title: string; lead?: ReactNode; lang: Lang; image?: ImageName; trail?: PageKey
}) {
  return (
    <header className={`page-head${image ? ' has-image' : ''}`}>
      <div className="wrap page-head-grid">
        <div className="page-head-text">
          {trail && <p className="trail"><a href={href(trail, lang)}>{t(lang).nav[trail]}</a></p>}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {image && <div className="loge"><Photo name={image} lang={lang} eager sizes="(min-width: 900px) 50vw, 100vw" /></div>}
      </div>
    </header>
  )
}

/** Marks something the current site does not say. Every one of these is listed in the findings file. */
export const Placeholder = ({ children }: { children: ReactNode }) => <p className="placeholder">{children}</p>

export const Ext = ({ to, lang, children, className }: { to: string; lang: Lang; children: ReactNode; className?: string }) => (
  <a href={to} rel="noopener" className={className}>{children}<span className="sr"> {t(lang).external}</span></a>
)
