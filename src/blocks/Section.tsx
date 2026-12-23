import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { type Lang, T } from '@/i18n'
import type { Action, Media } from '@/types'

/** What every section of a page may have around its own part. */
export type SectionProps = {
  lang: Lang
  id?: string
  title?: string
  text?: string[]
  tone?: 'pale'
  photo?: Media
  photoAlt?: string
  actions?: Action[]
  /** Something the firm still has to supply. */
  missing?: string
}

export const Paragraphs: React.FC<{ lang: Lang; children?: string[] }> = ({ lang, children }) =>
  children?.length ? (
    <div className="prose stack">
      {children.map((p) => (
        <p key={p}>
          <Md lang={lang}>{p}</Md>
        </p>
      ))}
    </div>
  ) : null

export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ lang, id, title, text, tone, photo, photoAlt, actions, missing, children }) => (
  <section className={tone === 'pale' ? 'band pale' : 'band'} id={id}>
    <div className="wrap flow">
      {photo && <img alt={photoAlt ?? photo.alt} className="strip" height={photo.height} loading="lazy" src={photo.url} width={photo.width} />}
      {title && <h2>{title}</h2>}
      <Paragraphs lang={lang}>{text}</Paragraphs>
      {children}
      {missing && (
        <p className="placeholder">
          <strong>{T[lang].missing}</strong> <Md lang={lang}>{missing}</Md>
        </p>
      )}
      <Buttons actions={actions} lang={lang} />
    </div>
  </section>
)
